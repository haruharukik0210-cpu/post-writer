import { posts } from "#site/content";
import Image from "next/image";
import { notFound } from "next/navigation";
import { format } from "date-fns/format";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import Mdx from "@/components/MdxComponent";
import { Metadata } from "next";
import { siteConfig } from "@/config/site";

async function getPostFromSlug(slug: string) {
	const post = posts.find((post) => post.slugAsParams === slug);
	return post;
}

export async function generateMetadata({params}: PageProps<"/blog/[slug]">
): Promise<Metadata> {
	const { slug } = await params;
	const page = await getPostFromSlug(slug);

	if (!page) {
		notFound();
	}

	return {
		title: page.title,
		description: page.description,
		openGraph: {
			type: "article",
			locale: "ja_JP",
			url: siteConfig.url,
			title: siteConfig.name,
			description: siteConfig.description,
			siteName: siteConfig.name,
		},
		twitter: {
			card: "summary_large_image",
			title: siteConfig.name,
			description: siteConfig.description,
			images: [`${siteConfig.url}${siteConfig.ogImage}`],
            creator: "Haruki Kimoto",
		},
	};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
	const slug = (await params).slug;
	const post = await getPostFromSlug(slug);

	if (!post) {
		notFound();
	}

	return (
		<article className="container max-w-3xl py-6 lg:py-10">
			<div>
				{post.date && <time>Published on {format(post.date, "yyyy/MM/dd")}</time>}
			</div>
			<h1 className="mt-2 font-extrabold text-4xl lg:text-5xl leading-tight">
				{post.title}
			</h1>
			{post.image && (
				<Image
					src={post.image}
					alt={post.title}
					width={720}
					height={405}
					className="my-8 border rounded-md bg-muted"
				/>
			)}
			<Mdx code={post.body} />
			<hr className="my-12" />
			<div className="py-6 text-center lg:py-12">
				<Link href="/blog" className={cn(buttonVariants({ variant: "ghost" }))}>
					全ての記事を見る
				</Link>
			</div>
		</article>
	);
}
