import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	typedRoutes: true,
	allowedDevOrigins: ["127.0.0.1"],
	reactCompiler: true,
	async redirects() {
		return ["/login", "/privacy", "/terms", "/waiting"].map((source) => ({
			source,
			destination: "/",
			permanent: true,
		}));
	},
};

export default nextConfig;
