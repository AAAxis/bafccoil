import { NextResponse, type NextRequest } from "next/server";
import { toInternal, toPublic } from "@/content/slugs";

/**
 * Serves the Hebrew public URLs (same as the old site) from ASCII route folders.
 *  - /אודות            → rewrite → /about        (URL bar keeps the Hebrew path)
 *  - /about (direct)   → 308     → /אודות        (one canonical URL per page)
 */
/** Old WordPress paths that no longer exist → nearest real page. */
const legacyRedirects: Record<string, string> = {
  "/שירותים": "/שירותי-משרד",
  "/מאמרים": "/מדברים-עלינו-ברשת",
};

export function proxy(request: NextRequest) {
  const raw = request.nextUrl.pathname;
  let path: string;
  try {
    path = decodeURIComponent(raw);
  } catch {
    return NextResponse.next();
  }
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);

  const legacy = legacyRedirects[path] ?? (path.startsWith("/המלצה/") ? "/" : undefined);
  if (legacy) {
    const url = request.nextUrl.clone();
    url.pathname = legacy;
    return NextResponse.redirect(url, 308);
  }

  const internal = toInternal(path);
  if (internal) {
    const url = request.nextUrl.clone();
    url.pathname = internal;
    return NextResponse.rewrite(url);
  }

  const canonical = toPublic(path);
  if (canonical) {
    const url = request.nextUrl.clone();
    url.pathname = canonical;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|api/|images/|video/|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)"],
};
