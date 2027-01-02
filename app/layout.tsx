import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Toaster } from "@/components/ui/sonner"

const geistSans = Noto_Sans_JP({
	variable: "--font-sans",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: siteConfig.name,
		template: `%s | ${siteConfig.name}`,
	},
	description: siteConfig.description,
	keywords: ["next.js", "react", "tailwind", "typescript"],
	authors: [
		{
			name: "Haruki Kimoto",
			url: siteConfig.url,
		},
	],
	openGraph: {
		type: "website",
		locale: "ja_JP",
		url: siteConfig.url,
		title: siteConfig.name,
		description: siteConfig.description,
		siteName: siteConfig.name,
	},
	twitter: {
		card: "summary_large_image",
		title: siteConfig.name,
		description: siteConfig.description,
		images: [`${siteConfig.url}${siteConfig.ogImage}`],
	},
	creator: "Haruki Kimoto",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="ja"
			className={`${geistSans.variable} bg-background h-full antialiased`}
		>
			{/* ブラウザの拡張機能（ColorZilla など）が body に属性を足しても、警告を出さない */}
			<body className="min-h-full flex flex-col" suppressHydrationWarning>
				{children}
				<Toaster theme="light" />
			</body>
		</html>
	);
}
