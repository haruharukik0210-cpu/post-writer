import Link from "next/link";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function IndexPage() {
	return (
		<section className="space-y-6 pt-6 pb-8 md:pt-10 md:pb-12 lg:py-32">
			<div className="container flex max-w-5xl flex-col items-center gap-4 text-center">
				{/* リンク先はレクチャー 9 で config/site.ts に移す */}
				<Link
					href="https://x.com"
					className="rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium"
					target="_blank"
					rel="noreferrer"
				>
					Xをフォローする
				</Link>
				<h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
					Post Writer
				</h1>
				<p className="max-w-2xl leading-normal text-muted-foreground sm:text-xl sm:leading-8">
					このアプリケーションはNext.js
					AppRouterで作られています。ユーザーは自由に投稿をポストすることができます。
				</p>
				<div className="space-x-4">
					<Link href="/login" className={cn(buttonVariants({ size: "lg" }))}>
						はじめる
					</Link>
					<Link
						href="https://github.com/haruharukik0210-cpu/post-writer"
						className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
						target="_blank"
						rel="noreferrer"
					>
						GitHub
					</Link>
				</div>
			</div>
		</section>
	);
}
