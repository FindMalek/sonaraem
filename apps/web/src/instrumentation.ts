import type { Instrumentation } from "next";
import { webEnv } from "@sonaraem/env/presets/web";
import { registerTracing } from "@sonaraem/tracing";

export async function register() {
	if (webEnv.SONARAEM_OTEL_SERVICE_NAME) {
		registerTracing({
			serviceName:
				webEnv.SONARAEM_OTEL_SERVICE_NAME ?? "sonaraem-web",
			samplingRate: webEnv.SONARAEM_OTEL_SAMPLING_RATE,
			enabled: webEnv.SONARAEM_OTEL_ENABLED,
			environment: webEnv.OBS_ENVIRONMENT,
			otlp:
				webEnv.SONARAEM_OTEL_EXPORTER_OTLP_ENDPOINT ||
				webEnv.SONARAEM_OTEL_EXPORTER_OTLP_TRACES_ENDPOINT
					? {
							endpoint: webEnv.SONARAEM_OTEL_EXPORTER_OTLP_ENDPOINT,
							tracesEndpoint:
								webEnv.SONARAEM_OTEL_EXPORTER_OTLP_TRACES_ENDPOINT,
							metricsEndpoint:
								webEnv.SONARAEM_OTEL_EXPORTER_OTLP_METRICS_ENDPOINT,
							logsEndpoint:
								webEnv.SONARAEM_OTEL_EXPORTER_OTLP_LOGS_ENDPOINT,
							headers: webEnv.SONARAEM_OTEL_EXPORTER_OTLP_HEADERS,
							compression: webEnv.SONARAEM_OTEL_EXPORTER_OTLP_COMPRESSION,
						}
					: undefined,
		});
	}

	if (process.env.NEXT_RUNTIME === "nodejs") {
		const { startGlitchtip } = await import("@sonaraem/tracing/glitchtip");
		await startGlitchtip({
			dsn: webEnv.GLITCHTIP_DSN,
			environment: webEnv.OBS_ENVIRONMENT,
		});
	}
}

export const onRequestError: Instrumentation.onRequestError = async (
	error,
	request,
	context,
) => {
	if (process.env.NEXT_RUNTIME !== "nodejs") return;
	const { captureRequestError } = await import("@sonaraem/tracing/glitchtip");
	await captureRequestError(error, request, context);
};
