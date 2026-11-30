import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/favicon.png",
        destination: "/assets/Favicon.png",
      },
      {
        source: "/favicon.ico",
        destination: "/assets/Favicon.png",
      },
    ];
  },
};

export default nextConfig;
