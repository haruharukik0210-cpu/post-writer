import { buttonVariants } from "@/components/ui/button";
import UserAuthForm from "@/components/UserAuthForm";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Register() {
	return (
		<div className="container grid h-screen w-screen flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
			<Link
				href={"/login"}
				className={cn(
					buttonVariants({ variant: "ghost" }),
					"absolute top-4 left-4 md:top-8 md:left-8",
				)}
			>
				ログイン
			</Link>

			{/* 左半分：色だけのパネル（スマホでは隠す） */}
			<div className="hidden h-full bg-muted lg:block" />

			{/* 右半分：フォーム */}
			<div className="lg:p-8">
				<div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
					<div className="space-y-2 text-center">
						<h1 className="text-2xl font-semibold tracking-tight">アカウントの作成</h1>
						<p className="text-sm text-muted-foreground">
							メールアドレスを入力してアカウントを作成してください。
						</p>
					</div>

					<UserAuthForm />

					<p className="px-8 text-center text-sm text-muted-foreground">
						続けてクリックすれば私たちの
						<Link href={"/terms"} className="underline underline-offset-4">
							利用規約
						</Link>
						と
						<Link href={"/privacy"} className="underline underline-offset-4">
							プライバシーポリシー
						</Link>
						に同意したことになります。
					</p>
				</div>
			</div>
		</div>
	);
}
