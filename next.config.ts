import type { NextConfig } from "next";

/** Old theme demo pages (ASCII paths) → nearest real page. Hebrew legacy paths are handled in proxy.ts. */
const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/blog-1", destination: "/" },
  { source: "/blog-2", destination: "/" },
  { source: "/pricing-table", destination: "/שירותי-משרד" },
  { source: "/single-service-2", destination: "/שירותי-משרד" },
  { source: "/rselements_pro/:slug*", destination: "/" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
