import Link from "next/link";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function IndexPage() {
	return (
		<>
			<section className="space-y-6 pt-6 pb-8 md:pt-10 md:pb-12 lg:py-32">
				<div className="container flex max-w-5xl flex-col items-center gap-4 text-center">
					<Link
						href={siteConfig.links.x}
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
							href={siteConfig.links.github}
							className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
							target="_blank"
							rel="noreferrer"
						>
							GitHub
						</Link>
					</div>
				</div>
			</section>

			<section className="container py-8 md:py-12 lg:py-24 bg-slate-50">
				<div className="text-center space-y-6 max-w-[58rem] mx-auto">
                    <h2 className="font-extrabold text-3xl md:text-6xl">サービスの特徴</h2>
                    <p className="text-center  text-muted-foreground sm:text-lg sm:leading-7">
                        このプロジェクトはモダンな技術スタックを使って作られたWebアプリケーションです。ユーザーは自由に投稿を作成、編集、削除することができます。
                    </p>
                </div>
			</section>
		</>
	);
}
