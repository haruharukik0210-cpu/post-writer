import { siteConfig } from "@/config/site";
import Link from "next/link";
import { NavItem } from "@/types";
import { useLockBodyScroll } from "@uidotdev/usehooks";

interface MobileNavProps {
	items: NavItem[];
}

export default function MobileNav({ items }: MobileNavProps) {
	useLockBodyScroll();

	return (
		<div className="fixed top-16 left-0 right-0 bottom-0 z-100 p-6 shadow md:hidden animate-in slide-in-from-bottom-80">
			<div className="grid gap-4 bg-popover p-4 text-popover-foreground ">
				<Link className="font-bold" href="/">
					{siteConfig.name}
				</Link>
				<nav className="text-sm flex gap-4">
					{items?.map((item, index) => (
						<Link key={`${index}`} href={item.href}>
							{item.title}
						</Link>
					))}
				</nav>
			</div>
		</div>
	);
}
