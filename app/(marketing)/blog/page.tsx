import { posts } from "#site/content";
import Image from "next/image";
import { format } from "date-fns";
import Link from "next/link";

export default function BlogPage() {
	const postList = posts;
	return (
		<div className="container max-w-4xl py-6 md:py-10">
			<div className="space-y-6">
				<h1 className="font-extrabold text-4xl lg:text-5xl">ブログ</h1>
				<p className="text-muted-foreground text-xl">
					veliteとMDXを使用しています。
				</p>
			</div>
			<hr className="my-8" />
			<div className="grid sm:grid-cols-2 gap-10">
				{postList.map((post, index) => (
					<article key={index} className="relative">
						{post.image && (
							<Image
								src={post.image}
								alt={post.title}
								width={804}
								height={452}
								className="border rounded-md bg-muted"
							/>
						)}
						<h2 className="text-2xl font-bold">{post.title}</h2>
						{post.description && (
							<p className="text-muted-foreground">{post.description}</p>
						)}
						{post.date && (
							<p className="text-sm text-muted-foreground">
								{format(post.date, "yyyy/MM/dd")}
							</p>
						)}
						<Link href={post.slug} className="absolute inset-0" />
					</article>
				))}
			</div>
		</div>
	);
}
