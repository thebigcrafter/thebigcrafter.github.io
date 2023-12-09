import Member from "@/types/Member";
import members from "../../data/members.json";
import MemberItem from "./MemberItem";

export default function () {
	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{(members as Member[]).map((mem: Member) => {
				return <MemberItem member={mem} key={mem.name} />;
			})}
		</div>
	);
}
