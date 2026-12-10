import { defineConfig, defineCollection, s } from "velite";

// content/ の Markdown（MDX）を読み込んで、.velite/ に JSON と型を作る
const posts = defineCollection({
	name: "Post", // 型の名前（Post 型ができる）
	pattern: "blog/**/*.mdx", // どのファイルを読むか（filePathPattern と同じ）
	schema: s
		.object({
			body: s.mdx(),
			title: s.string(),
			description: s.string().optional(),
			date: s.isodate(),
			image: s.string(),
			published: s.boolean().default(true),
			slug: s.path().transform((path) => `/${path}`),
		})
		.transform((data) => ({
			...data,
			// URL の [slug] と比べるための slug（"/blog/abc" → "abc"）
			slugAsParams: data.slug.split("/").slice(2).join("/"),
		})),
});

export default defineConfig({
	root: "content",
	output: {
		data: ".velite",
		clean: true,
	},
	collections: {
		posts,
	},
});
