import "@sonaraem/ui/styles/globals.css";
import type { Metadata, Viewport } from "next";

import { siteUrl } from "@/lib/site";

const title = "Sonaraem is retired";
const description =
	"Sonaraem turned a Spotify library into mood playlists. It's no longer maintained. I moved on to lodesong.";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: title,
		template: "%s · Sonaraem",
	},
	description,
	authors: [{ name: "Malek Gara-Hellal", url: "https://www.findmalek.com" }],
	robots: {
		index: true,
		follow: true,
	},
	openGraph: {
		type: "website",
		url: siteUrl,
		title,
		description,
		siteName: "Sonaraem",
	},
	twitter: {
		card: "summary",
		title,
		description,
	},
};

export const viewport: Viewport = {
	themeColor: "#14161a",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="dark">
			<body className="antialiased">{children}</body>
		</html>
	);
}
