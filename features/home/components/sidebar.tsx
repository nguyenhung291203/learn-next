"use client";

import Link from "next/link";
import { Home, Store, Utensils, ShoppingCart, Heart } from "lucide-react";
import clsx from "clsx";
import { useSidebarStore } from "../stores/sidebar.store";

const menu = [
	{ label: "Home", href: "/", icon: Home },
	{ label: "Restaurants", href: "/restaurants", icon: Store },
	{ label: "Foods", href: "/foods", icon: Utensils },
	{ label: "Cart", href: "/cart", icon: ShoppingCart },
	{ label: "Favorites", href: "/favorites", icon: Heart },
];

export default function HomeSidebar() {
	const { opened } = useSidebarStore();

	return (
		<aside
			className={clsx(
				"bg-background border-r p-4 transition-all duration-300",
				opened ? "w-64" : "w-16",
			)}
		>
			{/* Logo */}
			<h2
				className={clsx(
					"mb-6 text-xl font-bold transition-all",
					!opened && "text-center text-sm",
				)}
			>
				{opened ? "Osahan Eat" : "OE"}
			</h2>

			<nav className="space-y-2">
				{menu.map((item) => {
					const Icon = item.icon;

					return (
						<Link
							key={item.href}
							href={item.href}
							className={clsx(
								"text-muted-foreground hover:bg-accent hover:text-accent-foreground flex items-center rounded-lg transition",
								opened ? "gap-3 px-3 py-2" : "justify-center p-2",
							)}
							title={!opened ? item.label : undefined}
						>
							<Icon className="h-5 w-5 transition-all" />
							{opened && <span>{item.label}</span>}
						</Link>
					);
				})}
			</nav>
		</aside>
	);
}
