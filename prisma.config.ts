// Prisma 7 の設定ファイル（prisma の CLI コマンドが読む）
// .env を読みこむために dotenv を使う（Next.js の外で動くため）
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
	schema: "prisma/schema.prisma",
	migrations: {
		path: "prisma/migrations",
	},
	datasource: {
		// migrate などの「表を作る・変える」操作は、プーラーを通さない DIRECT_URL を使う
		// アプリが動いているときの接続は lib/db.ts で DATABASE_URL を使う
		url: env("DIRECT_URL"),
	},
});
