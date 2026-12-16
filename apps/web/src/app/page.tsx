import { SonaraemBrandHeader } from "@sonaraem/ui";
import Image from "next/image";

import { Pipeline } from "@/components/pipeline";
import { links } from "@/lib/site";

function TextLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	return (
		<a
			href={href}
			className="text-foreground underline underline-offset-2 hover:no-underline"
		>
			{children}
		</a>
	);
}

function Section({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="flex flex-col gap-4 border-border border-t pt-8 sm:pt-12">
			<h2 className="font-semibold text-foreground text-lg">{title}</h2>
			{children}
		</section>
	);
}

export default function RetiredPage() {
	return (
		<main className="min-h-svh bg-background font-sans">
			<div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-10 sm:gap-14 sm:px-12 sm:py-16">
				<div className="flex items-center justify-between">
					<SonaraemBrandHeader />
					<span className="border border-border px-2 py-0.5 text-muted-foreground text-xs uppercase tracking-widest">
						Retired
					</span>
				</div>

				<div className="border-foreground border-l-4 pl-5 sm:pl-8">
					<h1 className="font-semibold text-3xl text-foreground leading-tight tracking-tight sm:text-5xl">
						Sonaraem is retired.
					</h1>
					<p className="mt-4 max-w-xl text-muted-foreground text-sm leading-relaxed sm:mt-6 sm:text-base">
						I stopped working on it and it's no longer maintained. The
						dashboard, the waitlist and the api are switched off. If you signed
						in once, you can remove its access under{" "}
						<TextLink href={links.spotifyApps}>Spotify apps</TextLink>.
					</p>
				</div>

				<Section title="How it worked">
					<p className="max-w-xl text-muted-foreground text-sm leading-relaxed">
						Spotify gives you a flat pile of liked songs. Sonaraem pulled your
						whole library, had an LLM read every track (mood, theme, energy,
						era, genre), grouped the songs that belong together and pushed named
						playlists back to your account. Like a friend who has heard your
						whole collection and says "these forty are all late night, minor
						key, downtempo".
					</p>
					<Pipeline />
				</Section>

				<Section title="Why I stopped">
					<p className="max-w-xl text-muted-foreground text-sm leading-relaxed">
						Spotify caps an app in dev mode at 5 users, and getting past that
						needs a registered business. I built a scheduler that rotated
						friends through those 5 seats, then found out Spotify also only
						allows 5 allowlist adds a day for the whole app. Keeping it running
						for a few friends turned into more hassle than it was worth, so I'm
						stopping here. The full story is in{" "}
						<TextLink href={links.allowlistPost}>
							Five seats, five adds a day
						</TextLink>
						.
					</p>
				</Section>

				<Section title="What I use now: lodesong">
					<p className="max-w-xl text-muted-foreground text-sm leading-relaxed">
						I got tired of Spotify. The UI kept changing under me and every
						update moved something I used. So I built lodesong, a player that
						never changes unless I change it. It streams my own library from my
						home lab through Navidrome, with gapless playback, synced lyrics,
						offline songs and a keyboard shortcut for everything.
					</p>
					<figure className="flex flex-col gap-2">
						<Image
							src="/lodesong-queue.webp"
							alt="lodesong album page with the queue panel open on the right and the player bar at the bottom."
							width={1600}
							height={1000}
							sizes="(min-width: 768px) 672px, 100vw"
							className="h-auto w-full border border-border"
							priority
						/>
						<figcaption className="text-muted-foreground text-xs">
							lodesong on a generated demo library, not my music.
						</figcaption>
					</figure>
					<div className="flex flex-col gap-3 sm:flex-row">
						<a
							href={links.lodesong}
							className="bg-foreground px-4 py-2 text-center font-medium text-background text-sm hover:bg-foreground/90"
						>
							Try lodesong
						</a>
						<a
							href={links.lodesongCaseStudy}
							className="border border-border px-4 py-2 text-center font-medium text-foreground text-sm hover:border-foreground"
						>
							How I built it
						</a>
					</div>
				</Section>

				<footer className="flex flex-col gap-2 border-border border-t pt-6 text-muted-foreground text-xs sm:flex-row sm:justify-between">
					<p>
						The code stays on <TextLink href={links.repo}>GitHub</TextLink>.
						More in the{" "}
						<TextLink href={links.sonaraemCaseStudy}>case study</TextLink>.
					</p>
					<p>
						Built by <TextLink href={links.author}>Malek</TextLink>.
					</p>
				</footer>
			</div>
		</main>
	);
}
