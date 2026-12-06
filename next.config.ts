import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/favicon.png",
        destination: "/icons/favicon-144x144.png",
      },
      {
        source: "/favicon.ico",
        destination: "/icons/favicon-48x48.png",
      },
    ];
  },
};

export default nextConfig;
