"use client";

import LinkError from "@/components/LinkError";

export default function Error({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return <LinkError error={error} retry={unstable_retry} />;
}
