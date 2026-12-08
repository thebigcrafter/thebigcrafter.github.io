import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/layouts/Footer";
import React from "react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className={inter.className}>
				{children}
				<Footer />
			</body>
		</html>
	);
}

export const metadata: Metadata = {
	title: {
		default: "Projects | thebigcrafter",
		template: "%s | thebigcrafter",
	},
	description:
		"Open-source plugins, libraries and tools created by thebigcrafter.",
};
