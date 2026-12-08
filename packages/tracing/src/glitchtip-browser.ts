import type { Breadcrumb, ErrorEvent } from "@sentry/browser";

function withoutQuery(url: string) {
	return url.split(/[?#]/)[0] ?? url;
}

// Queries and hashes can carry tokens (OAuth callbacks), so only paths leave the browser.
function scrubEvent(event: ErrorEvent) {
	const request = event.request;
	if (request?.url) request.url = withoutQuery(request.url);
	if (request?.headers?.Referer) {
		request.headers.Referer = withoutQuery(request.headers.Referer);
	}
	if (request) delete request.query_string;
	return event;
}

function scrubBreadcrumb(breadcrumb: Breadcrumb) {
	if (breadcrumb.category === "console") return null;
	const data = breadcrumb.data;
	for (const key of ["from", "to", "url"]) {
		const value = data?.[key];
		if (data && typeof value === "string") data[key] = withoutQuery(value);
	}
	return breadcrumb;
}

function environmentFromHost(hostname: string) {
	if (hostname === "localhost" || hostname === "127.0.0.1")
		return "development";
	if (hostname.includes(".preview.")) return "preview";
	if (hostname.startsWith("staging.")) return "staging";
	return "production";
}

// Loads the SDK once the page is idle so it never competes with first paint.
export function startGlitchtipBrowser(dsn: string | undefined) {
	if (!dsn || typeof window === "undefined") return;
	const start = async () => {
		const { init } = await import("@sentry/browser");
		init({
			dsn,
			environment: environmentFromHost(window.location.hostname),
			tracesSampleRate: 0,
			ignoreErrors: [/ResizeObserver loop/, /extension:\/\//],
			beforeSend: scrubEvent,
			beforeBreadcrumb: scrubBreadcrumb,
		});
	};
	if ("requestIdleCallback" in window) {
		window.requestIdleCallback(start, { timeout: 4000 });
	} else {
		setTimeout(start, 2000);
	}
}
