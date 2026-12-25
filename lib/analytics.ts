/**
 * PostHog (US cloud). The project key is public by design: it can only send
 * events, not read them. Development builds send nothing unless
 * NEXT_PUBLIC_POSTHOG_KEY is set (in .env.local), so test visits don't mix
 * with real ones.
 */
const PROJECT_KEY = "phc_ziC7wKCDCWf2iqQ3r34CJzkxRhhxk2FK6uvEcgBLLkzA";

export const analytics = {
  key:
    process.env.NEXT_PUBLIC_POSTHOG_KEY ??
    (process.env.NODE_ENV === "production" ? PROJECT_KEY : ""),
  // Sent through this site (next.config.ts rewrites), so ad blockers don't drop it.
  apiHost: "/ingest",
  uiHost: "https://us.posthog.com",
};

/** "home", "dish", "vendor" or "other", from a path like /dish/123. */
export function pageType(pathname: string): string {
  if (pathname === "/") return "home";
  const first = pathname.split("/")[1];
  return first === "dish" || first === "vendor" ? first : "other";
}
