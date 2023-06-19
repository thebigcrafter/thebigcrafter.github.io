"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";

export default function () {
	return (
		<header className="grid h-96 place-items-center">
			<div className="w-11/12">
				<div>
					<p className="bg-gradient-to-r from-[#F28D9F] to-[#F28F79] bg-clip-text py-2 text-center text-6xl font-bold text-transparent">
						thebigcrafter
					</p>
				</div>
				<div>
					{" "}
					<p className="text-center text-5xl font-semibold text-white">
						Plugins for a{" "}
						<span className="animate-text bg-gradient-to-r from-[#64b3f4] via-[#a044ff] to-[#FFB75E] bg-clip-text text-center text-6xl text-transparent">
							new era
						</span>
					</p>
				</div>
				<div className="my-2">
					<p className="text-center text-2xl font-semibold text-base-content">
						High-quality open-source plugins for Minecraft server
						softwares.
					</p>
				</div>
			</div>
		</header>
	);
}
