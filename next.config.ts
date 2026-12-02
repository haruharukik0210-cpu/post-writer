import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // 講座のコードに合わせてオフにしている。独自機能 ①（公開ページ）でオンにする予定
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
