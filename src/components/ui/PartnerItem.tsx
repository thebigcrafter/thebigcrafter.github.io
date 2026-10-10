import Partner from "@/types/Partner";
import Image from "next/image";

interface Props {
	partner: Partner;
}

export default function PartnerItem({ partner }: Props) {
	return (
		<div className="card w-auto bg-neutral">
			<div className="h-full w-full">
				<Image
					src={partner.logo}
					alt="logo"
					className="mx-auto"
					width={128}
					height={128}
				/>
			</div>

			<div className="card-body">
				<h2 className="card-title">{partner.name}</h2>
				<p>{partner.description}</p>
			</div>
		</div>
	);
}
