"use client";

import { cn } from "cn";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import TextareaAutosize from "react-textarea-autosize";
import { useEffect, useState } from "react";

export default function Editor() {
	const [isMounted, setIsMounted] = useState<boolean>(false);

	const initializeEditor = async () => {
		// EditorJS とツールはブラウザ専用なので、サーバーで読み込まれないように、ここで読み込む
		const [
			{ default: EditorJS },
			{ default: Header },
			{ default: List },
			{ default: Code },
		] = await Promise.all([
			import("@editorjs/editorjs"),
			import("@editorjs/header"),
			import("@editorjs/list"),
			import("@editorjs/code"),
		]);

		const editor = new EditorJS({
			holder: "editor",
			placeholder: "ここに記事を書く",
			inlineToolbar: true,
			tools: {
				header: Header,
				list: List,
				code: Code,
			},
		});
	};

	useEffect(() => {
		if (typeof window !== "undefined") {
			setIsMounted(true);
		}
	}, []);

	useEffect(() => {
		if (isMounted) {
			initializeEditor();
		}
	}, [isMounted]);

	return (
		<form>
			<div className="grid w-full gap-10">
				<div className="flex w-full items-center justify-between">
					<div className="flex items-center space-x-10">
						<Link
							href={"/dashboard"}
							className={cn(buttonVariants({ variant: "ghost" }))}
						>
							戻る
						</Link>
						<p className="text-sm text-muted-foreground">公開</p>
					</div>
					<button className={cn(buttonVariants())} type="submit">
						<span>保存</span>
					</button>
				</div>
				<div>
					<TextareaAutosize
						id="title"
						autoFocus
						placeholder="Post Title"
						className="w-full resize-none overflow-hidden bg-transparent text-5xl outline-hidden"
					/>
				</div>
				<div id="editor" className="min-h-[500px]" />
				<p>
					Use
					<kbd className="rounded-md border bg-muted px-1 text-xs uppercase">
						Tab
					</kbd>
					to open the command menu
				</p>
			</div>
		</form>
	);
}
