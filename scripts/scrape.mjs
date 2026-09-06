/**
 * One-off content scraper for the bafc.co.il migration.
 *
 * Fetches every real page from the live WordPress site, saves the main-content
 * HTML + a readable text digest into reference/pages/, and downloads every
 * referenced image/video into public/images and public/video.
 *
 * Usage: node scripts/scrape.mjs
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
import path from "node:path";

const ORIGIN = "https://bafc.co.il";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36";

const PAGES = [
  "/",
  "/אודות/",
  "/שירותי-משרד/",
  "/צוות/",
  "/יצירת-קשר/",
  "/דרושים/",
  "/מדברים-עלינו-ברשת/",
  "/הצהרת-פרטיות/",
  "/הצהרת-נגישות/",
  "/שירותים/שירותי-ניהול-כספים-cfo/",
  "/שירותים/הנהלת-חשבונות-דיגיטלית/",
  "/שירותים/תכנון-חסכון-והתייעלות-עסקית/",
  "/שירותים/שירותי-ייעוץ-ותכנון-פיננסי/",
  "/שירותים/ניהול-כספי-קבוצות-רכישה/",
  "/שירותים/כתיבת-חווד-לביהמש/",
  "/שירותים/ביקורת-חקירתית/",
  "/שירותים/הערכות-שווי-ועבודות-כלכליות/",
  "/שירותים/שירותי-בודק-שכר-מוסמך/",
  "/שירותים/מיסוי-ומקרקעין/",
  "/שירותים/שירותי-שכר-מתקדמים/",
  "/שירותים/מיסוי-קריפטו/",
  "/צוות/פליקס-בויארין/",
  "/צוות/דודי-אמסלם/",
  "/צוות/גיל-טל/",
  "/צוות/אולגה/",
];

/** Hebrew / awkward upload filenames → clean ASCII names. */
const RENAME = {
  "פליקס-משרד-1030x688-1.jpeg": "felix-office.jpeg",
  "משרה-חדשה-2023-משרד.png": "job-2023.png",
  "D6EA5B05-3383-4904-8ECB-E2A8B194F881.svg": "logo-bafc.svg",
  "WhatsApp-Video-2020-07-01-at-10.10.41.mp4": "bafc-intro.mp4",
};

const ROOT = path.resolve(new URL("..", import.meta.url).pathname);
const REF_DIR = path.join(ROOT, "reference", "pages");
const IMG_DIR = path.join(ROOT, "public", "images");
const VID_DIR = path.join(ROOT, "public", "video");

const decode = (s) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

const unescapeHtml = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&#8217;|&rsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8230;|&hellip;/g, "…")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/[​‌‍﻿]/g, "");

const slugOf = (p) => (p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replace(/\//g, "__"));

function mainContent(html) {
  const m = html.match(/<\/header>([\s\S]*?)<footer/i);
  return (m ? m[1] : html)
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "");
}

function digest(html) {
  let t = html
    .replace(/<img[^>]*src="([^"]+)"[^>]*>/gi, (_, src) => ` [IMG:${src}] `)
    .replace(/<a[^>]*href="([^"]+)"[^>]*>/gi, (_, href) => ` [A:${decode(href)}] `)
    .replace(/<\/a>/gi, "[/A]")
    .replace(/<h([1-6])[^>]*>/gi, (_, n) => `\n${"#".repeat(Number(n))} `)
    .replace(/<(strong|b)>/gi, "**")
    .replace(/<\/(strong|b)>/gi, "**")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<(p|br|div|section|ul|ol|tr|h[1-6])[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  t = unescapeHtml(t).replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n");
  return t.trim();
}

function collectAssets(html) {
  const urls = new Set();
  const re = /(?:src|href|data-bg-image|data-src)="([^"]+\.(?:png|jpe?g|webp|svg|gif|mp4))(?:\?[^"]*)?"/gi;
  const bg = /url\((['"]?)([^'")]+\.(?:png|jpe?g|webp|svg|gif))\1\)/gi;
  const srcset = /srcset="([^"]+)"/gi;
  for (const m of html.matchAll(re)) urls.add(m[1]);
  for (const m of html.matchAll(bg)) urls.add(m[2]);
  for (const m of html.matchAll(srcset)) for (const part of m[1].split(",")) urls.add(part.trim().split(/\s+/)[0]);
  return [...urls]
    .map((u) => (u.startsWith("//") ? "https:" + u : u))
    .filter((u) => u.startsWith(ORIGIN) && !/\/plugins\/|emoji|placeholder\.png/.test(u));
}

/** Strip WordPress size suffix: photo-570x553.jpg → photo.jpg */
const originalOf = (u) => u.replace(/-\d{2,4}x\d{2,4}(\.[a-z0-9]+)$/i, "$1").replace(/-scaled(\.[a-z0-9]+)$/i, "$1");

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function download(url, dest) {
  if (await exists(dest)) return true;
  const res = await fetch(encodeURI(url), { headers: { "user-agent": UA } });
  if (!res.ok || !res.body) return false;
  await mkdir(path.dirname(dest), { recursive: true });
  await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
  return true;
}

async function main() {
  await mkdir(REF_DIR, { recursive: true });
  await mkdir(IMG_DIR, { recursive: true });
  await mkdir(VID_DIR, { recursive: true });

  const assets = new Set();
  for (const p of PAGES) {
    const url = ORIGIN + encodeURI(p);
    const res = await fetch(url, { headers: { "user-agent": UA } });
    if (!res.ok) {
      console.error("FAILED", res.status, p);
      continue;
    }
    const html = await res.text();
    const main = mainContent(html);
    const slug = slugOf(p);
    await writeFile(path.join(REF_DIR, `${slug}.html`), main);
    await writeFile(path.join(REF_DIR, `${slug}.txt`), digest(main));
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
    await writeFile(path.join(REF_DIR, `${slug}.meta.json`), JSON.stringify({ path: p, title: unescapeHtml(title), description: unescapeHtml(desc) }, null, 2));
    for (const a of collectAssets(html)) assets.add(decode(a));
    console.log("page", p, "→", slug, `(${main.length} bytes)`);
  }

  const manifest = {};
  for (const u of assets) {
    const orig = originalOf(u);
    const base0 = path.basename(new URL(orig).pathname);
    const base = RENAME[base0] || base0;
    const isVideo = /\.mp4$/i.test(base);
    const dest = path.join(isVideo ? VID_DIR : IMG_DIR, base);
    let ok = await download(orig, dest);
    if (!ok && orig !== u) ok = await download(u, dest);
    manifest[u] = ok ? `/${isVideo ? "video" : "images"}/${base}` : null;
    console.log(ok ? "asset" : "MISSING", u, "→", manifest[u]);
  }
  await writeFile(path.join(REF_DIR, "assets.json"), JSON.stringify(manifest, null, 2));
  console.log(`done: ${PAGES.length} pages, ${Object.values(manifest).filter(Boolean).length}/${assets.size} assets`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
