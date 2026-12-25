"use client";

import { useEffect } from "react";
import posthog from "posthog-js";
import { pageType } from "@/lib/analytics";

/** Sends one event when the page is shown, e.g. a shared link that is no longer available. */
export default function TrackView({ event }: { event: string }) {
  useEffect(() => {
    if (!posthog.__loaded) return;
    posthog.capture(event, { page: pageType(location.pathname), path: location.pathname });
  }, [event]);
  return null;
}
