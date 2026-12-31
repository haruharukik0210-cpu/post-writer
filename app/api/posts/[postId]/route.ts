import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { postPatchSchema } from "@/lib/validations/post";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const routeParamsSchema = z.object({
	postId: z.string(),
});

export async function PATCH(
	req: NextRequest,
	{ params }: { params: Promise<{ postId: string }> },
) {
	try {
		const { postId } = routeParamsSchema.parse(await params);
		if (!(await verifyCurrentUserHasAccessToPost(postId))) {
			return NextResponse.json(null, { status: 403 });
		}
		const json = await req.json();
		const body = postPatchSchema.parse(json);

		await db.post.update({
			where: {
				id: postId,
			},
			data: {
				title: body.title,
				content: body.content,
			},
		});
		return NextResponse.json(null, { status: 200 });
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(error.issues, { status: 422 });
		}
		console.error(error);
		return NextResponse.json(null, { status: 500 });
	}
}

export async function DELETE(
	req: NextRequest,
	{ params }: { params: Promise<{ postId: string }> },
) {
	try {
		const { postId } = routeParamsSchema.parse(await params);
		if (!(await verifyCurrentUserHasAccessToPost(postId))) {
			return NextResponse.json(null, { status: 403 });
		}

		await db.post.delete({
			where: {
				id: postId,
			},
		});
		return NextResponse.json(null, { status: 200 });
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(error.issues, { status: 422 });
		}
		console.error(error);
		return NextResponse.json(null, { status: 500 });
	}
}

async function verifyCurrentUserHasAccessToPost(postId: string) {
	const session = await getServerSession(authOptions);
	if (!session) {
		return false;
	}
	const count = await db.post.count({
		where: {
			id: postId,
			authorId: session?.user.id,
		},
	});

	return count > 0;
}
