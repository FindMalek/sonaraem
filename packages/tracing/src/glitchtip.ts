let sentry: typeof import("@sentry/node") | null = null;

export async function startGlitchtip(options: {
	dsn?: string;
	environment?: string;
}) {
	if (!options.dsn || sentry) return;
	sentry = await import("@sentry/node");
	sentry.init({
		dsn: options.dsn,
		environment: options.environment,
		// Errors only: traces already go to OpenObserve through the OTel SDK.
		skipOpenTelemetrySetup: true,
		sendDefaultPii: false,
	});
}

export async function captureRequestError(
	error: unknown,
	request: { method: string; path: string },
	context: { routePath: string; routeType: string; routerKind: string },
) {
	const client = sentry;
	if (!client) return;
	client.withScope((scope) => {
		scope.setTag("route", context.routePath);
		scope.setTag("route_type", context.routeType);
		scope.setTag("router", context.routerKind);
		scope.setContext("request", {
			method: request.method,
			path: request.path.split("?")[0],
		});
		if (typeof error === "object" && error && "digest" in error) {
			scope.setTag("digest", String((error as { digest: unknown }).digest));
		}
		client.captureException(error);
	});
	await client.flush(2000);
}
