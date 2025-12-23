"use client";

import HomeHeader from "@/features/home/components/home-header";
import HomeSidebar from "@/features/home/components/sidebar";
import clsx from "clsx";

export default function HomeLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-screen">
			<HomeSidebar />

			<main className={clsx("bg-muted/40 flex-1 transition-all duration-300")}>
				<HomeHeader />
				<div className="p-6">{children}</div>
			</main>
		</div>
	);
}
