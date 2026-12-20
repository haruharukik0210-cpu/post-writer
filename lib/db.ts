// アプリから DB を読み書きするための PrismaClient を 1 つだけ作るファイル
// Prisma 7 では、`prisma generate` で作られた場所から import し、
// DB 用のアダプター（PrismaPg）を渡して作る
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

function createPrismaClient() {
	const adapter = new PrismaPg({
		connectionString: process.env.DATABASE_URL!,
	});
	return new PrismaClient({ adapter });
}

// 開発中はファイルを保存するたびにコードが読みこみ直されるので、
// そのたびに新しい接続が増えないよう、globalThis に 1 つだけ置いて使い回す
const globalForPrisma = globalThis as unknown as {
	prisma?: ReturnType<typeof createPrismaClient>;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
	globalForPrisma.prisma = db;
}
