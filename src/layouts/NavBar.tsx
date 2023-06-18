"use client";

import Link from "next/link";

export default function () {
	return (
		<div className="navbar bg-base-100">
			<div className="navbar-start">
				<div className="dropdown">
					<label tabIndex={0} className="btn-ghost btn lg:hidden">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							className="h-5 w-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M4 6h16M4 12h8m-8 6h16"
							/>
						</svg>
					</label>
					<ul
						tabIndex={0}
						className="dropdown-content menu rounded-box menu-sm mt-3 w-52 bg-base-100 p-2 shadow"
					>
						<li>
							<Link href="/">Home</Link>
						</li>
						<li>
							<Link href="/projects">Projects</Link>
						</li>
						<li>
							<Link href="/blog">Blog</Link>
						</li>
					</ul>
				</div>
				<Link href="/">
					<span className="btn-ghost btn text-xl normal-case">
						thebigcrafter
					</span>
				</Link>
			</div>
			<div className="navbar-center hidden lg:flex">
				<ul className="menu menu-horizontal px-1">
					<li>
						<Link href="/">
							<span className="font-semibold">Home</span>
						</Link>
					</li>
					<li>
						<Link href="/projects">
							<span className="font-semibold">Projects</span>
						</Link>
					</li>
					<li>
						<Link href="/blog">
							<span className="font-semibold">Blog</span>
						</Link>
					</li>
				</ul>
			</div>
			{/** Breaks when removed */}
			<div className="navbar-end"></div>
		</div>
	);
}
