import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // 今はオフ。公開ページを作るときにオンにする予定
  cacheComponents: false,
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
