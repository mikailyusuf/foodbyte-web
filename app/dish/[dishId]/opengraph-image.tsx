import { formatNaira, getDish } from "@/lib/api";
import { linkPreview, ogSize } from "@/lib/og";

export const alt = "A dish on Foodbyte";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ dishId: string }> }) {
  const { dishId } = await params;
  const dish = await getDish(dishId).catch(() => null);
  if (!dish) {
    return linkPreview({ title: "Delivered in Maiduguri", subtitle: "Restaurants and grocery stores, brought to your door." });
  }
  return linkPreview({
    photoUrl: dish.image_urls[0],
    overline: dish.vendor?.name,
    title: dish.name,
    subtitle: dish.description,
    pill: formatNaira(dish.final_price),
  });
}
