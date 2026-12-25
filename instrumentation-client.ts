import posthog from "posthog-js";
import { analytics, pageType } from "@/lib/analytics";

// Runs before the site becomes interactive (Next.js instrumentation-client).
if (analytics.key) {
  try {
    posthog.init(analytics.key, {
      api_host: analytics.apiHost,
      ui_host: analytics.uiHost,
      // Page views on every navigation, including client-side ones.
      defaults: "2026-08-30",
      person_profiles: "identified_only",
      // Session replay is switched on in the PostHog project settings; inputs stay masked.
      session_recording: { maskAllInputs: true },
    });

    // Named events for elements marked data-track="event_name"; their
    // data-track-* attributes become properties (data-track-store → store).
    document.addEventListener(
      "click",
      (event) => {
        const target = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
        if (!target?.dataset.track) return;
        const properties: Record<string, string> = { page: pageType(location.pathname) };
        for (const [key, value] of Object.entries(target.dataset)) {
          if (key.startsWith("track") && key !== "track" && value) {
            properties[key.charAt(5).toLowerCase() + key.slice(6)] = value;
          }
        }
        posthog.capture(target.dataset.track, properties);
      },
      { capture: true },
    );
  } catch {
    // Analytics must never break the site.
  }
}
