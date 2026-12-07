import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "media.pichau.com.br" },
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "cdn.pacifiko.com" },
      { protocol: "https", hostname: "media.kingston.com" },
      { protocol: "https", hostname: "shop.sandisk.com" },
      { protocol: "https", hostname: "resource.logitechg.com" },
      { protocol: "https", hostname: "gamepowerpc.com" },
      { protocol: "https", hostname: "assets.umart.com.au" },
      { protocol: "https", hostname: "i5.walmartimages.com" },
    ],
  },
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
