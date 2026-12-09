import { defineConfig } from "cf/config";

export default defineConfig((ctx) => ({
	// Not a secret: pinning it lets cf run with only CLOUDFLARE_API_TOKEN.
	accountId: "e680616185a3b617a32987a6571991b7",
	worker: {
		name: "sora",
		compatibilityDate: "2025-01-01",
		entrypoint: "server.tsx",
		// Cloudflare provisions the hostname (and its certificate) on deploy;
		// the piconic.ai zone must be on this account for it to bind. Previews
		// do not apply domains.
		domains: ["sora.piconic.ai"],
		workersDev: false,
		// previewUrls defaults to workersDev (false here). Without it, branch
		// Previews (<branch>-sora.<subdomain>.workers.dev) and version URLs
		// get no workers.dev URL at all.
		previewUrls: true,
		// Workers Logs (dashboard → sora Worker → Observability) keep errors
		// traceable without a live tail attached. A Preview's logs and traces
		// are under Previews → <branch> → Observability.
		observability: ctx.isPreview
			? {
					enabled: true,
					logs: { enabled: true, invocationLogs: true },
					traces: { enabled: true, headSamplingRate: 1 },
				}
			: { enabled: true },
	},
}));
