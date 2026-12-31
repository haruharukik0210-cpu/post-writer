"use client";

import { cn } from "cn";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import TextareaAutosize from "react-textarea-autosize";
import type EditorJS from "@editorjs/editorjs";
import { useEffect, useRef, useState } from "react";
import { Post } from "@/lib/generated/prisma/client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postPatchSchema } from "@/lib/validations/post";
import { postPatchSchemaType } from "@/lib/validations/post";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Icon } from "./icon";

interface EditorProps {
	post: Pick<Post, "id" | "title" | "content" | "published">;
}

export default function Editor({ post }: EditorProps) {
	const ref = useRef<EditorJS | undefined>(undefined);
	const router = useRouter();
	const [isSaving, setIsSaving] = useState<boolean>(false);

	useEffect(() => {
		// この画面を開いている間だけ true。読み込み中に離れたかどうかの目印
		let isActive = true;

		const initializeEditor = async () => {
			const body = postPatchSchema.parse(post);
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

			// 読み込みを待つ間に離れていたら、作らない
			if (!isActive) return;

			const editor = new EditorJS({
				holder: "editor",
				onReady() {
					// 準備を待つ間に離れていたら、すぐ片付ける
					if (!isActive) {
						editor.destroy();
						return;
					}
					ref.current = editor;
				},
				data: body.content,
				placeholder: "ここに記事を書く",
				inlineToolbar: true,
				tools: {
					header: Header,
					list: List,
					code: Code,
				},
			});
		};

		initializeEditor();

		return () => {
			isActive = false;
			ref.current?.destroy();
			ref.current = undefined;
		};
	}, [post]);

	const { register, handleSubmit } = useForm<postPatchSchemaType>({
		resolver: zodResolver(postPatchSchema),
	});

	const onSubmit = async (data: postPatchSchemaType) => {
		setIsSaving(true);
		try {
			const blocks = await ref.current?.save();

			const response = await fetch(`/api/posts/${post.id}`, {
				method: "PATCH",
				headers: {
					"content-type": "application/json",
				},
				body: JSON.stringify({
					title: data.title,
					content: blocks,
				}),
			});

			if (!response.ok) {
				throw new Error("記事の保存に失敗しました");
			}

			router.refresh();
			toast.success("保存しました");
		} catch (err) {
			console.error(err);
			return toast.error("問題が発生しました。", {
				description: "記事を編集できません。",
			});
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<form onSubmit={(e) => handleSubmit(onSubmit)(e)}>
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
						{isSaving && <Icon.spinner className="mr-2 w-4 h-4 animate-spin" />}
						<span>保存</span>
					</button>
				</div>
				<div className="w-[800px] mx-auto">
					<TextareaAutosize
						id="title"
						autoFocus
						defaultValue={post.title}
						placeholder="Post Title"
						className="w-full resize-none overflow-hidden bg-transparent text-5xl outline-hidden"
						{...register("title")}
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
