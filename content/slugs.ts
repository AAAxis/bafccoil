/**
 * Public URLs stay Hebrew (identical to the old WordPress site) but Next.js
 * route folders are ASCII. `proxy.ts` rewrites a public Hebrew path to its
 * internal ASCII route, and redirects direct hits on the ASCII route back to
 * the canonical Hebrew URL.
 */

/** Static pages: public Hebrew path → internal ASCII route. */
export const staticRoutes: Record<string, string> = {
  "/אודות": "/about",
  "/שירותי-משרד": "/services",
  "/צוות": "/team",
  "/יצירת-קשר": "/contact",
  "/דרושים": "/careers",
  "/מדברים-עלינו-ברשת": "/press",
  "/הצהרת-פרטיות": "/privacy",
  "/הצהרת-נגישות": "/accessibility",
};

/** Service detail pages: Hebrew slug → ASCII key. */
export const serviceKeys: Record<string, string> = {
  "הנהלת-חשבונות-דיגיטלית": "digital-bookkeeping",
  "מיסוי-קריפטו": "crypto-tax",
  "שירותי-שכר-מתקדמים": "payroll",
  "שירותי-ניהול-כספים-cfo": "cfo",
  "מיסוי-ומקרקעין": "real-estate-tax",
  "שירותי-בודק-שכר-מוסמך": "certified-payroll-auditor",
  "הערכות-שווי-ועבודות-כלכליות": "valuations",
  "ביקורת-חקירתית": "forensic-audit",
  "כתיבת-חווד-לביהמש": "court-expert-opinions",
  "ניהול-כספי-קבוצות-רכישה": "purchase-groups",
  "שירותי-ייעוץ-ותכנון-פיננסי": "financial-planning",
  "תכנון-חסכון-והתייעלות-עסקית": "business-efficiency",
};

/** Team pages: Hebrew slug → ASCII key. */
export const teamKeys: Record<string, string> = {
  "פליקס-בויארין": "felix-boiarin",
  "דודי-אמסלם": "dudi-amsalem",
  "גיל-טל": "gil-tal",
  אולגה: "olga",
};

const invert = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [v, k]));
export const serviceSlugByKey = invert(serviceKeys);
export const teamSlugByKey = invert(teamKeys);
export const publicPathByInternal = invert(staticRoutes);

/** Dynamic prefixes: public Hebrew prefix → internal ASCII prefix + key map. */
export const dynamicRoutes = [
  { publicPrefix: "/שירותים/", internalPrefix: "/services/", keys: serviceKeys, slugs: serviceSlugByKey },
  { publicPrefix: "/צוות/", internalPrefix: "/team/", keys: teamKeys, slugs: teamSlugByKey },
];

/** Public Hebrew path → internal route, or null when the path is not a mapped page. */
export function toInternal(publicPath: string): string | null {
  if (staticRoutes[publicPath]) return staticRoutes[publicPath];
  for (const r of dynamicRoutes) {
    if (publicPath.startsWith(r.publicPrefix)) {
      const key = r.keys[publicPath.slice(r.publicPrefix.length)];
      return key ? r.internalPrefix + key : null;
    }
  }
  return null;
}

/** Internal ASCII route → canonical public Hebrew path, or null. */
export function toPublic(internalPath: string): string | null {
  if (publicPathByInternal[internalPath]) return publicPathByInternal[internalPath];
  for (const r of dynamicRoutes) {
    if (internalPath.startsWith(r.internalPrefix)) {
      const slug = r.slugs[internalPath.slice(r.internalPrefix.length)];
      return slug ? r.publicPrefix + slug : null;
    }
  }
  return null;
}
