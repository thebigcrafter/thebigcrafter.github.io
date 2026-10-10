import FeatureCardContent from "@/types/FeatureCardContent";

export default function FeatureCard({
	feature,
}: {
	feature: FeatureCardContent;
}) {
	return (
		<div className="card w-auto bg-neutral text-neutral-content">
			<div className="card-body">
				<h2 className="card-title text-2xl">
					{feature.icon}
					{feature.title}
				</h2>
				<p>{feature.description}</p>
			</div>
		</div>
	);
}
