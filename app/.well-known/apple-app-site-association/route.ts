import { appleAppSiteAssociation, wellKnownHeaders } from "@/lib/app-links";

// iOS Universal Links: https://foodbyte.ng/.well-known/apple-app-site-association
// (no file extension; Apple fetches it through its CDN).
export const dynamic = "force-static";

export function GET() {
  return Response.json(appleAppSiteAssociation(), { headers: wellKnownHeaders });
}
