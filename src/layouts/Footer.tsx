import { faDiscord, faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Footer() {
	return (
		<footer className="footer items-center bg-base-300 p-4 text-base-content">
			<div className="grid-flow-col items-center">
				<p>Copyright © 2023 - All right reserved</p>
			</div>
			<div className="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
				<a
					href="https://github.com/thebigcrafter"
					target="_blank"
					rel="noopener noreferrer"
					className="h-auto w-6"
				>
					<FontAwesomeIcon icon={faGithub} />
				</a>
				<a
					href="https://discord.com/invite/nbrqWj3t"
					target="_blank"
					rel="noopener noreferrer"
					className="h-auto w-6"
				>
					<FontAwesomeIcon icon={faDiscord} />
				</a>
			</div>
		</footer>
	);
}
