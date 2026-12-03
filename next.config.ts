import type { NextConfig } from "next";

/**
 * Dual-host static export.
 * - Cloudflare Pages: `npm run build:cf` -> served from the domain root.
 * - GitHub Pages:     `npm run build:gh` -> served from `/D5/` (NEXT_PUBLIC_BASE_PATH).
 *
 * Note: Cache Components and Partial Prefetching are not supported with
 * `output: 'export'`, so they are intentionally left disabled.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
