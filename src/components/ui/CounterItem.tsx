"use client";

import CountUp from "react-countup";
import type { ReactElement } from "react";

export default function CounterItem({
	icon,
	title,
	data,
}: {
	icon: ReactElement;
	title: string;
	data: number | null;
}) {
	return (
		<div className="card w-auto bg-neutral text-neutral-content hover:cursor-pointer">
			<div className="card-body">
				<span className="ml-1 w-6">{icon}</span>
				<p className="card-title mr-1 text-6xl font-semibold">
					{data === null ? (
						"—"
					) : (
						<CountUp start={0} end={data} duration={1} />
					)}
				</p>
				<p className="text-lg font-semibold">{title}</p>
			</div>
		</div>
	);
}
