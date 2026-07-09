import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt =
  "Foodbyte — Food Delivery & Logistics in Maiduguri, Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public", "logo-white.png")
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFA507",
          gap: 36,
        }}
      >
        <img src={logoSrc} alt="" width={542} height={180} />
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: "#ffffff",
            textAlign: "center",
            maxWidth: 900,
          }}
        >
          {site.tagline}
        </div>
        <div
          style={{
            fontSize: 26,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          Get the app on the App Store &amp; Google Play
        </div>
      </div>
    ),
    { ...size }
  );
}
