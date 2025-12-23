"use client";

import clsx from "clsx";

type CategoryCardProps = {
	title: string;
	image?: string;
	icon?: React.ReactNode;
	active?: boolean;
	onClick?: () => void;
};

export default function CategoryCard({
	title,
	image,
	icon,
	active = false,
	onClick,
}: CategoryCardProps) {
	return (
		<button
			onClick={onClick}
			className={clsx(
				"group flex flex-col items-center justify-center gap-3 rounded-xl border p-4 transition-all",
				"hover:bg-accent hover:shadow-sm",
				active && "border-primary bg-accent",
			)}
		>
			{/* Image / Icon */}
			<div
				className={clsx(
					"bg-muted flex size-14 items-center justify-center rounded-full transition-all",
					"group-hover:scale-105",
				)}
			>
				{image ? (
					// eslint-disable-next-line @next/next/no-img-element
					<img src={image} alt={title} className="h-8 w-8 object-contain" />
				) : (
					icon
				)}
			</div>

			{/* Title */}
			<span className={clsx("text-sm font-medium", active && "text-primary")}>
				{title}
			</span>
		</button>
	);
}
