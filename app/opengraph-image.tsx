import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt =
  "Foodbyte: food, groceries and parcels delivered in Maiduguri";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public", "logo.png")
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
          backgroundColor: "#FFAD0A",
          gap: 36,
        }}
      >
        <img src={logoSrc} alt="" width={600} height={196} />
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: "#141310",
            textAlign: "center",
            maxWidth: 900,
          }}
        >
          {site.tagline}
        </div>
        <div
          style={{
            fontSize: 26,
            color: "rgba(20,19,16,0.7)",
          }}
        >
          Get the app on the App Store &amp; Google Play
        </div>
      </div>
    ),
    { ...size }
  );
}
