/**
 * Reads public dish and vendor data from the Foodbyte API, for the pages that
 * shared links open (foodbyte.ng/dish/{id} and foodbyte.ng/vendor/{id}).
 * Only runs on the server; the browser never calls the API.
 */

const API_BASE_URL = (process.env.API_BASE_URL ?? "http://127.0.0.1:8000/api").replace(/\/+$/, "");

/** Pages refresh their data at most every five minutes. */
const REVALIDATE_SECONDS = 300;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isUuid = (value: string) => UUID.test(value);

export type Dish = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  discount: number;
  final_price: number;
  is_active: boolean;
  is_available: boolean;
  image_urls: string[];
  categories: { id: number; name: string; slug: string }[];
  vendor: DishVendor | null;
};

export type DishVendor = {
  id: string;
  name: string;
  slug: string | null;
  logo_url: string | null;
  address: string | null;
  is_active: boolean;
  is_blocked?: boolean;
  is_open?: boolean;
};

type WeeklyHours = Record<string, { is_open: boolean; open: string; close: string }>;

export type Vendor = {
  id: string;
  name: string;
  slug: string | null;
  logo_url: string | null;
  address: string | null;
  is_active: boolean;
  is_blocked: boolean;
  /** An object, or the same as a JSON string (what the vendor endpoint sends for the app). */
  opening_hours: WeeklyHours | string | null;
};

/** Not found, or hidden (inactive or blocked): the page says it isn't available. */
export class NotAvailable extends Error {}

type Envelope<T> = { success?: boolean; data?: T };

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (res.status === 404) throw new NotAvailable(path);
  if (!res.ok) throw new Error(`Foodbyte API ${res.status} for ${path}`);
  return (await res.json()) as T;
}

/** Some older endpoints answer without the { success, data } envelope. */
function unwrap<T>(body: T | Envelope<T>): T {
  if (body && typeof body === "object" && "data" in body && "success" in body) {
    return (body as Envelope<T>).data as T;
  }
  return body as T;
}

const vendorVisible = (v: { is_active: boolean; is_blocked?: boolean }) => v.is_active && !v.is_blocked;

export async function getDish(id: string): Promise<Dish> {
  if (!isUuid(id)) throw new NotAvailable(id);
  const body = await getJson<Envelope<{ dish: Dish }>>(`/v1/catalog/dishes/${id}`);
  const dish = body.data?.dish;
  if (!dish || !dish.is_active || !dish.vendor || !vendorVisible(dish.vendor)) {
    throw new NotAvailable(id);
  }
  return dish;
}

/**
 * A vendor by id or slug. Until the API looks up slugs (v21 DB1.3), a slug
 * gets an error from the API; that counts as not available, not as an outage.
 */
export async function getVendor(idOrSlug: string): Promise<Vendor> {
  let vendor: Vendor;
  try {
    vendor = unwrap(await getJson<Vendor | Envelope<Vendor>>(`/v1/user/vendor/${encodeURIComponent(idOrSlug)}`));
  } catch (error) {
    if (!isUuid(idOrSlug) && !(error instanceof NotAvailable)) throw new NotAvailable(idOrSlug);
    throw error;
  }
  if (!vendor?.id || !vendorVisible(vendor)) throw new NotAvailable(idOrSlug);
  return vendor;
}

/** The vendor's dishes customers can see, newest API order. */
export async function getVendorDishes(vendorId: string): Promise<Dish[]> {
  const body = await getJson<Envelope<{ items: Dish[] }>>(`/v1/user/vendor/dishes/${vendorId}?per_page=24`);
  return (body.data?.items ?? []).filter((d) => d.is_active);
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Whether the vendor is open now, by its weekly hours in Lagos time. */
export function isOpenNow(raw: Vendor["opening_hours"], now = new Date()): boolean | null {
  const hours = parseHours(raw);
  if (!hours) return null;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const today = hours[get("weekday").toLowerCase()];
  if (!today) return null;
  if (!today.is_open) return false;
  const time = `${get("hour")}:${get("minute")}`;
  return today.close > today.open
    ? time >= today.open && time < today.close
    : time >= today.open || time < today.close;
}

function parseHours(raw: Vendor["opening_hours"]): WeeklyHours | null {
  if (!raw) return null;
  if (typeof raw !== "string") return raw;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as WeeklyHours) : null;
  } catch {
    return null;
  }
}
