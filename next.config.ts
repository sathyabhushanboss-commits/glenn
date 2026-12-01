import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All photos in /public/images are already compressed WebP, so serve them as-is.
    // This skips Vercel Image Optimization, whose free-tier quota returns
    // 402 Payment Required once exceeded and breaks every image on the site.
    unoptimized: true,
  },
};

export default nextConfig;
