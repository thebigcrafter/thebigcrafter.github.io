import FeatureCardContent from "@/types/FeatureCardContent";
import FeatureCard from "./FeatureCard";

export default function ({ features }: { features: FeatureCardContent[] }) {
	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{(features as FeatureCardContent[]).map(
				(fea: FeatureCardContent) => {
					return <FeatureCard feature={fea} key={fea.title} />;
				}
			)}
		</div>
	);
}
