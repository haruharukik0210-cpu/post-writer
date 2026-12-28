"use client";

import { cn } from "cn";
import { ButtonProps, buttonVariants } from "./ui/button";
import { useState } from "react";
import { Icon } from "./icon";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type PostCreateButtonProps = ButtonProps;

export default function PostCreateButton({
	className,
	variant,
	...props
}: PostCreateButtonProps) {
	const [isLoading, setIsLoading] = useState(false);
	const Router = useRouter();

	const onclick = async () => {
		setIsLoading(true);
		try {
			const response = await fetch("/api/posts", {
				method: "POST",
				headers: {
					"Content-type": "application/json",
				},
				body: JSON.stringify({
					title: "Untitled Post",
				}),
			});

			if (!response.ok) {
				throw new Error("記事の作成に失敗しました"); // catch に飛ばす
			}

			const post = await response.json();
			Router.push(`/editor/${post.id}`);
		} catch (err) {
			console.error(err);
			toast.error("問題が発生しました。", {
				description: "記事を作成できません。",
			});
		} finally {
			setIsLoading(false); // 成功でも失敗でも必ず通る
		}
	};

	return (
		<button
			className={cn(
				buttonVariants(),
				{ "cursor-not-allowed opacity-60": isLoading },
				className,
			)}
			onClick={onclick}
			disabled={isLoading}
			{...props}
		>
			{isLoading ? (
				<Icon.spinner className="animate-spin mr-2 h-4 w-4" />
			) : (
				<Icon.add className="mr-2" />
			)}
			新しい投稿
		</button>
	);
}
