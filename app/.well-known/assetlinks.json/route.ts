import { assetLinks, wellKnownHeaders } from "@/lib/app-links";

// Android App Links: https://foodbyte.ng/.well-known/assetlinks.json
export const dynamic = "force-static";

export function GET() {
  return Response.json(assetLinks(), { headers: wellKnownHeaders });
}
