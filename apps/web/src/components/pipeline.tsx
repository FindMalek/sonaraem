const stages = [
	{ name: "Sync", text: "Pull saved songs and playlists", spotify: true },
	{ name: "Lyrics", text: "Fetch lyrics from LRCLIB" },
	{ name: "Classify", text: "An LLM tags mood, theme, energy, era, genre" },
	{ name: "Embed", text: "Turn each tag set into a vector" },
	{ name: "Cluster", text: "Group songs that sound alike" },
	{ name: "Generate", text: "Name each group, mix up the artists" },
	{ name: "Match", text: "Fit new songs into old playlists" },
	{ name: "Export", text: "Push the playlists back", spotify: true },
] as const;

export function Pipeline() {
	return (
		<figure className="flex flex-col gap-4">
			<ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
				{stages.map((stage, index) => {
					const spotify = "spotify" in stage && stage.spotify;
					return (
						<li
							key={stage.name}
							className={
								spotify
									? "flex flex-col gap-2 border border-primary bg-primary/10 p-3"
									: "flex flex-col gap-2 border border-border bg-card p-3"
							}
						>
							<div className="flex items-center gap-2">
								<span className="flex size-5 items-center justify-center bg-primary font-semibold text-[11px] text-primary-foreground">
									{index + 1}
								</span>
								<span className="font-semibold text-foreground text-sm">
									{stage.name}
								</span>
							</div>
							<p className="text-muted-foreground text-xs leading-snug">
								{stage.text}
							</p>
							<p
								className={
									spotify
										? "mt-auto font-semibold text-[11px] text-foreground"
										: "mt-auto text-[11px] text-muted-foreground"
								}
							>
								{spotify ? "Spotify API" : "Local, on Postgres"}
							</p>
						</li>
					);
				})}
			</ol>
			<figcaption className="text-muted-foreground text-xs leading-snug">
				Eight background jobs on Trigger.dev. Only sync and export ever talked
				to Spotify, the six in between ran on data already in Postgres.
			</figcaption>
		</figure>
	);
}
