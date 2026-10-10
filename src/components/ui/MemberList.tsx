import Member from "@/types/Member";
import MemberItem from "./MemberItem";

export default function MemberList({ members }: { members: Member[] }) {
	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{members.map((member) => (
				<MemberItem member={member} key={member.name} />
			))}
		</div>
	);
}
