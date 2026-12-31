import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // self-contained server for the acot-web VM: node .next/standalone/server.js
  cacheComponents: true,
  partialPrefetching: true,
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
