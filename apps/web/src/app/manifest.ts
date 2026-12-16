import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Sonaraem",
		short_name: "Sonaraem",
		description:
			"Sonaraem is retired. It turned a Spotify library into mood playlists. I moved on to lodesong.",
		theme_color: "#14161a",
		background_color: "#14161a",
		display: "standalone",
		icons: [
			{ src: "/icon-192.png", sizes: "192x192", type: "image/png" },
			{ src: "/icon-384.png", sizes: "384x384", type: "image/png" },
			{ src: "/icon-512.png", sizes: "512x512", type: "image/png" },
		],
	};
}
