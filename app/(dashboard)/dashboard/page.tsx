import DashBoardHeader from "@/components/DashBoardHeader";
import DashBoardShell from "@/components/DashBoardShell";
import PostCreateButton from "@/components/PostCreateButton";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function DashboardPage() {

    const user = await getCurrentUser();

    if (!user) {
        redirect("/login")
    }

    const posts = await db.post.findMany({
        where: {
            authorId: user.id,
        },
        select: {
            id: true,
            title: true,
            published: true,
            createdAt: true
        },
        orderBy: {
            updatedAt: "desc"
        }
    })

    console.log(posts);

	return (
		<DashBoardShell>
            <DashBoardHeader heading="記事作成" text="記事の作成と管理">
                <PostCreateButton />
            </DashBoardHeader>
		</DashBoardShell>
	);
}

