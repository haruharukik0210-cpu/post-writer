import { defineConfig } from "velite";

// content/ の Markdown（MDX）を読み込んで、.velite/ に JSON と型を作る
export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    clean: true,
  },
  collections: {
    // ここに記事の項目（スキーマ）を書く
  },
});
