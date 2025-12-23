"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useSidebarStore } from "../stores/sidebar.store";
import { useRouter } from "next/navigation";

export default function HomeHeader() {
	const { toggle } = useSidebarStore();
	const router = useRouter();

	return (
		<header className="border-b bg-white">
			<div className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4">
				{/* Toggle sidebar */}
				<Button variant="ghost" size="icon" onClick={toggle}>
					<Menu className="h-5 w-5" />
				</Button>

				{/* Search */}
				<div className="flex-1">
					<Input placeholder="Search restaurants or food..." className="h-11" />
				</div>

				{/* Actions */}
				<div className="flex items-center gap-3">
					<Button variant="ghost" onClick={() => router.push("/login")}>
						Login
					</Button>
					<Button onClick={() => router.push("/register")}>Sign up</Button>
				</div>
			</div>
		</header>
	);
}
