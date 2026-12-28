"use client";

import { cn } from "cn";
import { ButtonProps, buttonVariants } from "./ui/button";
import { useState } from "react";
import { Icon } from "./icon";
import { useRouter } from "next/navigation";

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
		const response = await fetch("/api/posts", {
			method: "POST",
			headers: {
				"Content-type": "application/json",
			},
			body: JSON.stringify({
				title: "Untitled Post",
			}),
		});

		setIsLoading(false);
		if (!response.ok) {
			return;
		}

		const post = await response.json();
		Router.push(`/editor/${post.id}`);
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
