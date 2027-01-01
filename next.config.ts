import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // self-contained server for the acot-web VM: node .next/standalone/server.js
  cacheComponents: true,
  partialPrefetching: true,
  // the page was called /solutions/investors until January 2027
  redirects: async () => [{ source: "/solutions/investors", destination: "/solutions/everyone", permanent: true }],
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
