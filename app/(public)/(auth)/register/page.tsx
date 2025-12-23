"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
	return (
		<div className="space-y-6">
			{/* Title */}
			<div className="space-y-1">
				<h2 className="text-2xl font-bold">Create an account</h2>
				<p className="text-muted-foreground text-sm">
					Join Osahan Eat and start ordering your favorite food
				</p>
			</div>

			{/* Form */}
			<form className="space-y-4">
				<Input placeholder="Full name" />
				<Input type="email" placeholder="Email" />
				<Input type="password" placeholder="Password" />
				<Input type="password" placeholder="Confirm password" />

				<Button className="w-full">Sign up</Button>
			</form>

			{/* Footer */}
			<p className="text-muted-foreground text-center text-sm">
				Already have an account?{" "}
				<Link
					href="/login"
					className="text-primary underline-offset-4 hover:underline"
				>
					Login
				</Link>
			</p>
		</div>
	);
}
