import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
	return (
		<div className="space-y-6">
			{/* Title */}
			<div>
				<h2 className="text-2xl font-bold">Login</h2>
				<p className="text-muted-foreground text-sm">
					Welcome back! Please login to your account.
				</p>
			</div>

			{/* Form */}
			<form className="space-y-4">
				<Input placeholder="Email" />
				<Input type="password" placeholder="Password" />

				<Button className="w-full">Login</Button>
			</form>

			{/* Footer */}
			<p className="text-center text-sm text-muted-foreground">
				Don’t have an account?{" "}
				<Link
					href="/register"
					className="text-primary underline-offset-4 hover:underline"
				>
					Sign up
				</Link>
			</p>
		</div>
	);
}
