// Umami on the homelab. Renders nothing until both values are set at build.
export function UmamiScript({
	url,
	websiteId,
}: {
	url?: string;
	websiteId?: string;
}) {
	if (!url || !websiteId) return null;
	return (
		<script
			async
			src={`${url.replace(/\/$/, "")}/script.js`}
			data-website-id={websiteId}
			data-exclude-search="true"
		/>
	);
}
