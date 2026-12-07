import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Every page on this site is prerendered at build time (no revalidation, no
 * server data), so the prerendered HTML is served straight from Workers
 * static assets. If a page ever needs revalidation, switch this to the R2
 * incremental cache.
 */
export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
