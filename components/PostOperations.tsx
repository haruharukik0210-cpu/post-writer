"use client";

import type { Post } from "@/lib/generated/prisma/client";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Icon } from "./icon";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

async function deletePost(postId: string) {
	try {
		const response = await fetch(`/api/posts/${postId}`, {
			method: "DELETE",
		});

		if (!response.ok) {
			throw new Error("Failed");
		}

		return true;
	} catch (err) {
		toast.error("問題が発生しました。", {
			description: "記事を削除できませんでした。",
		});
	}
}

interface PostOperationsProps {
	post: Pick<Post, "id" | "title">;
}

export default function PostOperations({ post }: PostOperationsProps) {
	const router = useRouter();
	const [showDeleteAlert, setShowDeleteAlert] = useState<boolean>(false);
	const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);

	const handleDelete = async (e: React.MouseEvent) => {
		e.preventDefault(); // 押してすぐ閉じるのを止める
		setIsDeleteLoading(true);
		const deleted = await deletePost(post.id);
		setIsDeleteLoading(false);
		if (deleted) {
			setShowDeleteAlert(false);
			setIsDeleteLoading(false);
			router.refresh();
		}
	};
	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger>
					<Icon.ellipsis className="h-4 w-4" />
				</DropdownMenuTrigger>
				<DropdownMenuContent>
					<DropdownMenuItem>
						<Link href={`/editor/${post.id}`} className="w-full">
							編集
						</Link>
					</DropdownMenuItem>
					<DropdownMenuSeparator />
					<DropdownMenuItem
						className="text-destructive cursor-pointer focus:text-destructive"
						onClick={() => setShowDeleteAlert(true)}
					>
						削除
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>本当にこの記事を削除しますか？</AlertDialogTitle>
						<AlertDialogDescription>
							この操作は取り消しができません。
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>キャンセル</AlertDialogCancel>
						<AlertDialogAction
							onClick={handleDelete}
							className="bg-red-600 focus:ring-red-600 hover:bg-red-300"
						>
							{isDeleteLoading ? <Icon.spinner className="animate-spin mr-1 w-4 h-4" /> : <Icon.trash className="mr-1 w-4 h-4" />}
							削除
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</>
	);
}
