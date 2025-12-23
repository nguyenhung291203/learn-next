import CategoryCard from "@/features/category/components/category-card";
import { Coffee, IceCream, Pizza } from "lucide-react";

export default function HomePage() {
	return (
		<div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6">
			<CategoryCard title="Pizza" icon={<Pizza />} />
			<CategoryCard title="Coffee" icon={<Coffee />} />
			<CategoryCard title="Dessert" icon={<IceCream />} />
		</div>
	);
}
