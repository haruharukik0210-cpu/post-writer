import DashBoardHeader from "@/components/DashBoardHeader";
import DashBoardShell from "@/components/DashBoardShell";
import PostCreateButton from "@/components/PostCreateButton";

export default function DashboardPage() {
	return (
		<DashBoardShell>
            <DashBoardHeader heading="記事作成" text="記事の作成と管理">
                <PostCreateButton />
            </DashBoardHeader>
		</DashBoardShell>
	);
}

