"use client";

import { cn } from "cn";
import { ButtonProps, buttonVariants } from "./ui/button";
import { useState } from "react";
import { Icon } from "./icon";

type PostCreateButtonProps = ButtonProps;

export default function PostCreateButton({
	className,
	variant,
	...props
}: PostCreateButtonProps) {
	const [isLoading, setIsLoading] = useState(false);

	const onclick = async () => {};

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
