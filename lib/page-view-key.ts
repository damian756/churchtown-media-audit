/**
 * The key middleware.ts sends with a page view to /api/p, so only the middleware adds rows there. Our own database
 * server (the move off Neon, Dec 2026) speaks TCP, which the Edge middleware cannot open, so it hands the row to that
 * Node route. Derived from DATABASE_URL, which both sides already hold, so there is no new secret to keep; it travels
 * only from this site's middleware to this site's own route. Works in the Edge and Node runtimes alike.
 */
export async function pageViewKey(databaseUrl: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`page-view:${databaseUrl}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
