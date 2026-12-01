import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All photos live in /public/images as high-quality WebP and are served as WebP.
    formats: ["image/webp"],
    qualities: [75, 85, 90],
  },
};

export default nextConfig;
