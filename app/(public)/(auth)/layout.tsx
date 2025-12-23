import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-screen">
			{/* Left - Branding */}
			<div className="from-primary to-primary/80 relative hidden w-1/2 flex-col justify-between bg-linear-to-br p-10 text-white lg:flex">
				<div>
					<h1 className="text-3xl font-bold">Osahan Eat</h1>
					<p className="mt-2 text-sm opacity-90">
						Order food from your favorite restaurants
					</p>
				</div>

				<div className="text-sm opacity-80">
					© {new Date().getFullYear()} Osahan Eat. All rights reserved.
				</div>
			</div>

			{/* Right - Auth form */}
			<div className="flex flex-1 items-center justify-center px-4">
				<div className="w-full max-w-md">{children}</div>
			</div>
		</div>
	);
}
