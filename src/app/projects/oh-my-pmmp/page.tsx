import FeaturesList from "@/components/ui/FeaturesList";
import GemContainer from "@/components/ui/GemContainer";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import features from "../../../data/oh-my-pmmp/features.json";
import FeatureCardContent from "@/types/FeatureCardContent";

export default function () {
	return (
		<>
			<Header />
			<div className="mx-auto w-10/12 my-12">
				<FeaturesList features={features as FeatureCardContent[]} />
			</div>
		</>
	);
}

function Header() {
	return (
		<div className="my-6 min-h-min w-full">
			<div className="mx-auto grid h-full w-10/12 grid-cols-1 lg:grid-cols-2">
				<div className="flex flex-col justify-center">
					<div className="">
						<p className="my-1 bg-gradient-to-r from-[#8ca6db] to-[#b993d6] bg-clip-text py-2 text-6xl font-extrabold text-transparent">
							oh-my-pmmp
						</p>
						<p className="my-1 text-3xl font-semibold text-white">
							Next generation plugin manager
						</p>
						<p className="my-1 text-xl font-semibold text-base-content">
							An open source plugin under the GPL-3.0 license that
							makes your plugin management easier and faster.
						</p>
					</div>
					<div className="join-vertical join my-3 gap-3 lg:join-horizontal">
						<Link
							href={""}
							className="btn w-full bg-gradient-to-r from-[#8ca6db] to-[#b993d6] text-white lg:w-24"
						>
							Install
						</Link>
						<Link
							href="https://github.com/thebigcrafter/oh-my-pmmp"
							target="_blank"
							className="btn w-full bg-black lg:w-56"
						>
							<span className="h-6 w-6">
								<FontAwesomeIcon icon={faGithub} />
							</span>{" "}
							View on GitHub
						</Link>
					</div>
				</div>
				<div className="hidden h-full w-full lg:block">
					<GemContainer />
				</div>
			</div>
		</div>
	);
}
