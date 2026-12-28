import DashBoardHeader from "@/components/DashBoardHeader";
import DashBoardShell from "@/components/DashBoardShell";
import PostCreateButton from "@/components/PostCreateButton";
import PostItem from "@/components/PostItem";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
	const user = await getCurrentUser();

	if (!user) {
		redirect("/login");
	}

	const posts = await db.post.findMany({
		where: {
			authorId: user.id,
		},
		select: {
			id: true,
			title: true,
			published: true,
			createdAt: true,
		},
		orderBy: {
			updatedAt: "desc",
		},
	});

	return (
		<DashBoardShell>
			<DashBoardHeader heading="記事作成" text="記事の作成と管理">
				<PostCreateButton />
			</DashBoardHeader>
			<div className="mt-5">
				{posts.length > 0 ? (
					<div className="divide-y border rounded-md">
						{posts.map((post) => (
							<PostItem key={post.id} post={post}></PostItem>
						))}
					</div>
				) : (
					<div>投稿がありません。</div>
				)}
			</div>
		</DashBoardShell>
	);
}
