import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * The link preview card for a shared dish or restaurant (WhatsApp, X,
 * Facebook, iMessage...): the photo on the left, the name, details and a
 * yellow pill on the right, under the Foodbyte logo.
 */

export const ogSize = { width: 1200, height: 630 };

const INK = "#141310";
const CREAM = "#faf7f0";
const BRAND = "#ffad0a";

async function fonts() {
  const [display, bold, medium] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/BricolageGrotesque-ExtraBold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Inter-Bold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Inter-Medium.ttf")),
  ]);
  return [
    { name: "Bricolage", data: display, weight: 800 as const, style: "normal" as const },
    { name: "Inter", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

/**
 * Fetches the photo as a data URL. Only JPEG and PNG can be drawn, and a
 * slow or missing photo leaves the card without one rather than failing it.
 */
async function photo(url: string | null | undefined): Promise<string | null> {
  if (!url) return null;
  try {
    const res = await fetch(url, {
      headers: { Accept: "image/jpeg,image/png;q=0.9" },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    const type = res.headers.get("content-type")?.split(";")[0] ?? "";
    if (!res.ok || !["image/jpeg", "image/png"].includes(type)) return null;
    const bytes = Buffer.from(await res.arrayBuffer());
    return `data:${type};base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

export async function linkPreview(card: {
  photoUrl?: string | null;
  overline?: string | null;
  title: string;
  subtitle?: string | null;
  pill?: string | null;
}) {
  const [logo, picture, fontList] = await Promise.all([readFile(join(process.cwd(), "public/logo.png")), photo(card.photoUrl), fonts()]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const title = clip(card.title, 56);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: CREAM, padding: 36, fontFamily: "Inter" }}>
        <div
          style={{
            width: 520,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 36,
            overflow: "hidden",
            backgroundColor: BRAND,
          }}
        >
          {picture ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={picture} alt="" width={520} height={558} style={{ width: 520, height: 558, objectFit: "cover" }} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoSrc} alt="" width={340} height={111} />
          )}
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "20px 12px 20px 56px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={190} height={62} />

          <div style={{ display: "flex", flexDirection: "column" }}>
            {card.overline && (
              <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "rgba(20,19,16,0.55)", marginBottom: 14 }}>
                {clip(card.overline, 38)}
              </div>
            )}
            <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: title.length > 28 ? 58 : 72, lineHeight: 1.02, letterSpacing: -2, color: INK }}>
              {title}
            </div>
            {card.subtitle && (
              <div style={{ display: "flex", fontSize: 26, fontWeight: 500, color: "rgba(20,19,16,0.6)", marginTop: 18, lineHeight: 1.35 }}>
                {clip(card.subtitle, 90)}
              </div>
            )}
            {card.pill && (
              <div style={{ display: "flex", marginTop: 26 }}>
                <div style={{ display: "flex", backgroundColor: BRAND, color: INK, borderRadius: 999, padding: "12px 26px", fontSize: 34, fontWeight: 700 }}>
                  {card.pill}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: "rgba(20,19,16,0.55)" }}>
            Order on the Foodbyte app · foodbyte.ng
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fontList },
  );
}
