"use client";

import Link from "next/link";
import { NavItem } from "@/types";
import MobileNav from "./MobileNav";
import { useState } from "react";

interface MainNavProps {
	items: NavItem[];
	children?: React.ReactNode;
}

export default function MainNav({ items }: MainNavProps) {
	const [isShowModal, setIsShowModal] = useState<boolean>(false);

	return (
		<div className="flex items-center gap-6 md:gap-10">
			<Link href="/" className="hidden md:flex">
				<span className="font-bold hidden sm:inline-block">Post Writer</span>
			</Link>
			<nav className="md:flex gap-6 hidden">
				{items?.map((item, index) => (
					<Link
						key={`main-nav-item-${index}`}
						href={item.href}
						className="text-lg sm:text-sm font-medium hover:text-foreground/80"
					>
						{item.title}
					</Link>
				))}
			</nav>
			<button
				className="md:hidden flex items-center"
				onClick={() => setIsShowModal(!isShowModal)}
			>
				<span>メニュー</span>
			</button>
			{isShowModal && <MobileNav items={items} />}
		</div>
	);
}
