import Partner from "@/types/Partner";
import partners from "../../data/partners.json";
import PartnerItem from "./PartnerItem";

export default function () {
	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{(partners as Partner[]).map((partner: Partner) => {
				return <PartnerItem partner={partner} key={partner.name} />;
			})}
		</div>
	);
}
