import { site } from "@/lib/site";

/**
 * The files Android and iOS fetch to let the Foodbyte app open
 * foodbyte.ng/dish/... and foodbyte.ng/vendor/... links (App Links and
 * Universal Links). Each host (foodbyte.ng and www.foodbyte.ng) must serve
 * them itself, with no redirect. ..
 */



/** The link paths the app opens. Everything else stays on the website. */
export const appLinkPaths = ["/dish/*", "/vendor/*"];

const FINGERPRINT = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;

/**
 * SHA-256 fingerprints of the Android signing keys, from
 * ANDROID_SHA256_FINGERPRINTS (comma-separated): the Play app signing key,
 * plus the upload key for test builds. Malformed entries are left out, so one
 * typo can't break the file for the others.
 */
export function androidFingerprints(raw = process.env.ANDROID_SHA256_FINGERPRINTS ?? ""): string[] {
  const valid: string[] = [];
  for (const entry of raw.split(",")) {
    const value = entry.trim().toUpperCase();
    if (!value) continue;
    if (FINGERPRINT.test(value)) valid.push(value);
    else console.warn(`assetlinks.json: ignoring malformed fingerprint "${entry.trim()}"`);
  }
  return [...new Set(valid)];
}

/** An empty list is valid JSON and verifies nothing. */
export function assetLinks(fingerprints = androidFingerprints()) {
  if (fingerprints.length === 0) return [];
  return [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: site.androidPackage,
        sha256_cert_fingerprints: fingerprints,
      },
    },
  ];
}

export function appleAppSiteAssociation() {
  return {
    applinks: {
      details: [
        {
          appIDs: [...site.iosAppIds],
          components: appLinkPaths.map((path) => ({ "/": path })),
        },
      ],
    },
  };
}

export const wellKnownHeaders = {
  "Content-Type": "application/json",
  "Cache-Control": "public, max-age=3600",
};
