import { faDiscord, faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function () {
	return (
		<footer className="footer items-center bg-base-300 p-4 text-base-content">
			<div className="grid-flow-col items-center">
				<p>Copyright © 2023 - All right reserved</p>
			</div>
			<div className="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
				<Link
					href="https://github.com/thebigcrafter"
					target="_blank"
					className="h-auto w-6"
				>
					<FontAwesomeIcon icon={faGithub} />
				</Link>
				<Link href="/discord" target="_blank" className="h-auto w-6">
					<FontAwesomeIcon icon={faDiscord} />
				</Link>
			</div>
		</footer>
	);
}
