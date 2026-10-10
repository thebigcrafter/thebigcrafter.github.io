import Member from "@/types/Member";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";

interface Props {
	member: Member;
}

export default function MemberItem({ member }: Props) {
	return (
		<div className="card w-auto bg-neutral">
			<div className="card-body items-center">
				<div className="avatar">
					<div className="h-36 w-36 rounded-full">
						<Image
							src={member.avatar}
							alt="avatar"
							width={144}
							height={144}
						/>
					</div>
				</div>
				<h2 className="card-title text-center">{member.name}</h2>
				<p className="text-center">{member.role}</p>
				<div className="card-actions items-center justify-center">
					<Link
						href={`https://github.com/${member.github}`}
						target="_blank"
						className="h-auto w-6"
					>
						<FontAwesomeIcon icon={faGithub} className="" />
					</Link>
				</div>
			</div>
		</div>
	);
}
