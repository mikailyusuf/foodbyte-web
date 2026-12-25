import { getVendor, getVendorDishes } from "@/lib/api";
import { linkPreview, ogSize } from "@/lib/og";

export const alt = "A restaurant on Foodbyte";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ vendorId: string }> }) {
  const { vendorId } = await params;
  const vendor = await getVendor(decodeURIComponent(vendorId)).catch(() => null);
  if (!vendor) {
    return linkPreview({ title: "Delivered in Maiduguri", subtitle: "Restaurants and grocery stores, brought to your door." });
  }
  // A dish photo fills the card better than a small square logo.
  const dishes = await getVendorDishes(vendor.id).catch(() => []);
  const dishPhoto = dishes.find((d) => d.image_urls[0])?.image_urls[0];
  return linkPreview({
    photoUrl: dishPhoto ?? vendor.logo_url,
    overline: "Order from",
    title: vendor.name,
    subtitle: vendor.address,
    pill: "Delivers in Maiduguri",
  });
}
