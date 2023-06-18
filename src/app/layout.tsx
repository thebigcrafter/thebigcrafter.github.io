import Footer from "@/layouts/Footer";
import "./globals.css";
import { Open_Sans } from "next/font/google";
import NavBar from "@/layouts/NavBar";

const openSans = Open_Sans({subsets: ["latin"]});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className={openSans.className}>
				<NavBar/>
				{children}
				<Footer />
			</body>
		</html>
	);
}

export const metadata = {
	title: "thebigcrafter",
};