export const site = {
  name: "Foodbyte",
  legalName: "Foodbyte",
  url: "https://foodbyte.ng",
  email: "info@foodbyte.ng",
  whatsappNumber: "2349133389120",
  phoneDisplay: "0913 338 9120",
  tagline: "Restaurants and stores in Maiduguri, delivered to your door",
  description:
    "Foodbyte is an on-demand delivery app for Maiduguri, Nigeria. Order from restaurants and grocery stores and a rider brings it to your door, so you never have to make the trip. Send packages across the city too.",
  appStoreUrl: "https://apps.apple.com/ng/app/foodbyte/id6747685892",
  appStoreId: "6747685892",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.afrifusionsys.foodbyt",
  // OneLink sends each visitor to the right store (or opens the app when installed).
  appUrl: "https://onelink.to/gzvd8e",

  // The customer app, as the deep-link verification files name it.
  androidPackage: "com.afrifusionsys.foodbyt",
  iosAppIds: ["3AS3NHW9D4.com.afrifusion.foodbytapp"],

  address: {
    street: "Block J Office 8, Kashim Shettima Plaza, Bama Road",
    landmark: "Opp. UNIMAID Gate 1",
    city: "Maiduguri",
    state: "Borno State",
    country: "Nigeria",
    countryCode: "NG",
  },
  geo: { latitude: 11.8311, longitude: 13.151 },

  // TODO: replace "#" with real profile URLs when available
  socials: {
    twitter: "#",
    instagram: "#",
    facebook: "#",
  },
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mailtoLink = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const fullAddress = `${site.address.street}, ${site.address.landmark}, ${site.address.city}, ${site.address.state}, ${site.address.country}`;

export const faqs = [
  {
    question: "Where does Foodbyte deliver?",
    answer:
      "Foodbyte currently delivers across Maiduguri, Borno State, Nigeria — with more Nigerian cities coming soon. We deliver from restaurants and grocery stores, and carry parcels across the city.",
  },
  {
    question: "Can I order groceries?",
    answer:
      "Yes. Alongside restaurants, Foodbyte has grocery stores and supermarkets in Maiduguri. Add your groceries and household essentials to your cart and a rider brings them to your door.",
  },
  {
    question: "How can I pay for my order?",
    answer:
      "All payments are made securely in the Foodbyte app when you place your order, so there's no cash to hand over at the door.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. Once your order is placed you can follow it in real time in the Foodbyte app, from the vendor all the way to your doorstep.",
  },
  {
    question: "How do I become a Foodbyte vendor?",
    answer:
      "Restaurants, supermarkets, grocery stores and other businesses in Maiduguri can join Foodbyte and reach thousands of new customers. Email info@foodbyte.ng or message us on WhatsApp and our team will onboard you.",
  },
  {
    question: "Can Foodbyte deliver parcels, not just food and groceries?",
    answer:
      "Yes. Send a parcel from the app: a rider picks it up and delivers it across Maiduguri, on demand or at a time you choose.",
  },
] as const;
