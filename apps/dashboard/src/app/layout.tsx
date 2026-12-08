import "@sonaraem/ui/styles/globals.css";

import { env } from "@sonaraem/env/dashboard";
import { UmamiScript } from "@sonaraem/ui";
import type { Metadata, Viewport } from "next";

import AppProviders from "@/components/layout/app-providers";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();
const title = "Sonaraem Dashboard";
const description = "Manage your Spotify library and playlists in Sonaraem.";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: title,
		template: "%s — Sonaraem Dashboard",
	},
	description,
	robots: {
		index: false,
		follow: false,
	},
	openGraph: {
		type: "website",
		url: siteUrl,
		title,
		description,
		siteName: "Sonaraem Dashboard",
	},
	twitter: {
		card: "summary",
		title,
		description,
	},
};

export const viewport: Viewport = {
	themeColor: "#173322",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className="antialiased">
				<AppProviders>{children}</AppProviders>
				<UmamiScript
					url={env.NEXT_PUBLIC_UMAMI_URL}
					websiteId={env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
				/>
			</body>
		</html>
	);
}
