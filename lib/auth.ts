import NextAuth, { type NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { db } from "@/lib/db";

export const authOptions: NextAuthOptions = {
	// Configure one or more authentication providers
	// allowDangerousEmailAccountLinking：同じメールアドレスなら、GitHub でも Google でも同じユーザーとして入れる
	// メールの持ち主を確認しているサービスだけに付ける（ログイン方法を足すときは見直す）
	providers: [
		GithubProvider({
			clientId: process.env.GITHUB_ID!,
			clientSecret: process.env.GITHUB_SECRET!,
			allowDangerousEmailAccountLinking: true,
		}),
		GoogleProvider({
			clientId: process.env.GOOGLE_ID!,
			clientSecret: process.env.GOOGLE_SECRET!,
			allowDangerousEmailAccountLinking: true,
		}),
		// ...add more providers here
	],
	adapter: PrismaAdapter(db),
	pages: {
		signIn: "/login",
	},
	callbacks: {
		async session({ token, session }) {
			if (token) {
				session.user.id = token.sub!;
				session.user.name = token.name;
				session.user.email = token.email;
				session.user.image = token.picture;
			}

			return session;
		},
	},
    session: {
        strategy: "jwt"
    }
};

export default NextAuth(authOptions);
