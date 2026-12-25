import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GetTheApp from "@/components/GetTheApp";
import RemoteImage from "@/components/RemoteImage";
import { formatNaira, getVendor, getVendorDishes, isOpenNow, NotAvailable, type Vendor } from "@/lib/api";
import { site } from "@/lib/site";

type Props = { params: Promise<{ vendorId: string }> };

async function loadVendor(vendorId: string): Promise<Vendor | null> {
  try {
    return await getVendor(decodeURIComponent(vendorId));
  } catch (error) {
    if (error instanceof NotAvailable) return null;
    throw error;
  }
}

/** Shared links use the slug once the API accepts it, otherwise the id. */
const vendorPath = (vendor: Vendor, requested: string) => `/vendor/${decodeURIComponent(requested) === vendor.slug ? vendor.slug : vendor.id}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { vendorId } = await params;
  const vendor = await loadVendor(vendorId);
  if (!vendor) return { title: "Restaurant not available", robots: { index: false } };

  const path = vendorPath(vendor, vendorId);
  const url = `${site.url}${path}`;
  const title = `${vendor.name}: order on Foodbyte`;
  const description = `Order from ${vendor.name}${vendor.address ? `, ${vendor.address}` : ""}. Delivered to your door with Foodbyte.`;
  const image = vendor.logo_url;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url, title, description, siteName: site.name, ...(image && { images: [{ url: image, alt: vendor.name }] }) },
    twitter: { card: "summary", title, description, ...(image && { images: [image] }) },
    itunes: { appId: site.appStoreId, appArgument: url },
  };
}

export default async function VendorPage({ params }: Props) {
  const { vendorId } = await params;
  const vendor = await loadVendor(vendorId);
  if (!vendor) notFound();

  const dishes = await getVendorDishes(vendor.id);
  const open = isOpenNow(vendor.opening_hours);

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 pb-24 pt-10 sm:px-8 lg:pt-16">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
          <section className="flex flex-col justify-between rounded-[2rem] bg-white p-7 ring-1 ring-ink/8 sm:p-10">
            <div>
              <RemoteImage src={vendor.logo_url} alt={`${vendor.name} logo`} className="h-20 w-20 rounded-full ring-4 ring-cream sm:h-24 sm:w-24" />
              <h1 className="display-type mt-6 text-4xl font-extrabold leading-[1.02] sm:text-6xl">{vendor.name}</h1>
              {vendor.address && <p className="mt-4 text-lg text-ink/60">{vendor.address}</p>}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {open !== null && (
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${open ? "bg-emerald-50 text-emerald-700" : "bg-ink/5 text-ink/60"}`}
                >
                  <span className={`h-2 w-2 rounded-full ${open ? "bg-emerald-500" : "bg-ink/30"}`} />
                  {open ? "Open now" : "Closed now"}
                </span>
              )}
              <span className="rounded-full bg-brand-soft px-3.5 py-1.5 text-sm font-semibold text-brand-deep">Delivers in Maiduguri</span>
            </div>
          </section>

          <GetTheApp
            title={`Order from ${vendor.name}`}
            text="Get the Foodbyte app to see the full menu, pay online or on delivery, and follow your rider live."
          />
        </div>

        {dishes.length > 0 && (
          <section className="mt-16">
            <h2 className="display-type text-3xl font-extrabold sm:text-4xl">On the menu</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dishes.map((dish) => (
                <li key={dish.id}>
                  <Link href={`/dish/${dish.id}`} className="group block overflow-hidden rounded-3xl bg-white ring-1 ring-ink/8 transition hover:-translate-y-1 hover:shadow-lg">
                    <RemoteImage src={dish.image_urls[0]} alt={dish.name} className="aspect-[4/3] w-full" />
                    <div className="p-5">
                      <h3 className="font-semibold leading-snug">{dish.name}</h3>
                      <p className="mt-2 flex items-center gap-2">
                        <span className="font-bold">{formatNaira(dish.final_price)}</span>
                        {!dish.is_available && <span className="text-sm text-ink/45">Sold out</span>}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
