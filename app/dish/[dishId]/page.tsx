import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GetTheApp from "@/components/GetTheApp";
import RemoteImage from "@/components/RemoteImage";
import { formatNaira, getDish, NotAvailable, type Dish } from "@/lib/api";
import { site } from "@/lib/site";

type Props = { params: Promise<{ dishId: string }> };

async function loadDish(dishId: string): Promise<Dish | null> {
  try {
    return await getDish(dishId);
  } catch (error) {
    if (error instanceof NotAvailable) return null;
    throw error;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { dishId } = await params;
  const dish = await loadDish(dishId);
  if (!dish) return { title: "Dish not available", robots: { index: false } };

  const url = `${site.url}/dish/${dish.id}`;
  const title = dish.vendor ? `${dish.name} from ${dish.vendor.name}` : dish.name;
  const description =
    dish.description?.trim() || `Order ${dish.name} for ${formatNaira(dish.final_price)} on Foodbyte, delivered in Maiduguri.`;
  const image = dish.image_urls[0];
  return {
    title,
    description,
    alternates: { canonical: `/dish/${dish.id}` },
    openGraph: { type: "website", url, title, description, siteName: site.name, ...(image && { images: [{ url: image, alt: dish.name }] }) },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, ...(image && { images: [image] }) },
    itunes: { appId: site.appStoreId, appArgument: url },
  };
}

export default async function DishPage({ params }: Props) {
  const { dishId } = await params;
  const dish = await loadDish(dishId);
  if (!dish) notFound();

  const vendor = dish.vendor;
  const hasDiscount = dish.discount > 0 && dish.final_price < dish.price;

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 pb-24 pt-10 sm:px-8 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid gap-3">
            <RemoteImage src={dish.image_urls[0]} alt={dish.name} className="aspect-square w-full rounded-[2rem]" />
            {dish.image_urls.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {dish.image_urls.slice(1, 5).map((url) => (
                  <RemoteImage key={url} src={url} alt="" className="aspect-square w-full rounded-2xl" />
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col">
            {vendor && (
              <Link
                href={`/vendor/${vendor.id}`}
                className="inline-flex w-fit items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-4 ring-1 ring-ink/8 transition hover:ring-ink/20"
              >
                <RemoteImage src={vendor.logo_url} alt="" className="h-8 w-8 rounded-full" />
                <span className="text-sm font-semibold">{vendor.name}</span>
              </Link>
            )}

            <h1 className="display-type mt-6 text-4xl font-extrabold leading-[1.02] sm:text-6xl">{dish.name}</h1>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <p className="display-type text-3xl font-bold">{formatNaira(dish.final_price)}</p>
              {hasDiscount && <p className="text-lg text-ink/45 line-through">{formatNaira(dish.price)}</p>}
              {!dish.is_available && (
                <span className="rounded-full bg-ink/5 px-3 py-1 text-sm font-semibold text-ink/60">Sold out right now</span>
              )}
            </div>

            {dish.categories.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {dish.categories.map((c) => (
                  <li key={c.id} className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand-deep">
                    {c.name}
                  </li>
                ))}
              </ul>
            )}

            {dish.description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">{dish.description}</p>}

            {vendor?.address && (
              <p className="mt-6 flex items-start gap-2 text-ink/60">
                <PinIcon />
                {vendor.address}
              </p>
            )}

            <div className="mt-10">
              <GetTheApp
                title="Order this on Foodbyte"
                text="Get the app to add it to your cart, pay online or on delivery, and follow your rider live."
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
