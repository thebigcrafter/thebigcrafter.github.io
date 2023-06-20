import GemContainer from "@/components/ui/GemContainer";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function () {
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
							className="btn w-full lg:w-24 bg-gradient-to-r from-[#8ca6db] to-[#b993d6] text-white"
						>
							Install
						</Link>
						<Link
							href="https://github.com/thebigcrafter/oh-my-pmmp"
							target="_blank"
							className="btn bg-black w-full lg:w-56"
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

function Old() {
	return (
		<div className="grid place-items-center">
			<div className="grid h-96 w-11/12 grid-cols-1 md:grid-cols-2">
				<div className="grid place-content-center gap-y-3 px-10">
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
					<div className="flex gap-2">
						<button className="btn w-24 bg-gradient-to-r from-[#8ca6db] to-[#b993d6] text-white">
							Install
						</button>
						<Link
							href="https://github.com/thebigcrafter/oh-my-pmmp"
							target="_blank"
						>
							<button className="btn bg-black">
								<span className="h-6 w-6">
									<FontAwesomeIcon icon={faGithub} />
								</span>{" "}
								View on GitHub
							</button>
						</Link>
					</div>
				</div>
				<div className="hidden md:grid md:place-items-center">
					<div className="h-full w-10/12">
						<GemContainer />
					</div>
				</div>
			</div>
		</div>
	);
}
