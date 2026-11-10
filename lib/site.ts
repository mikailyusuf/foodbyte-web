export const site = {
  name: "Foodbyte",
  legalName: "Foodbyte",
  url: "https://foodbyte.ng",
  email: "info@foodbyte.ng",
  whatsappNumber: "2349133389120",
  phoneDisplay: "0913 338 9120",
  tagline: "Food & anything else, delivered fast in Maiduguri",
  description:
    "Foodbyte is a logistics and technology-driven company providing on-demand and scheduled delivery in Maiduguri, Nigeria. Order food from local vendors, send packages across the city, and get reliable last-mile delivery for your business.",

  appStoreUrl: "https://apps.apple.com/ng/app/foodbyte/id6747685892",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.afrifusionsys.foodbyt",
  // OneLink sends each visitor to the right store (or opens the app when installed).
  appUrl: "https://onelink.to/gzvd8e",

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
      "Foodbyte currently delivers across Maiduguri, Borno State, Nigeria — with more Nigerian cities coming soon. We deliver food from local vendors as well as packages and parcels city-wide.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Most food orders arrive within 20–45 minutes, depending on the vendor's preparation time and your location. Package dispatch and scheduled deliveries run on the time you choose.",
  },
  {
    question: "How can I pay for my order?",
    answer:
      "You can pay online securely in the app, or choose cash on delivery — whichever is easier for you.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. Once your order is placed you can follow it in real time in the Foodbyte app, from the vendor all the way to your doorstep.",
  },
  {
    question: "How do I become a Foodbyte vendor?",
    answer:
      "Restaurants, supermarkets, pharmacies and other businesses in Maiduguri can join Foodbyte and reach thousands of new customers. Email info@foodbyte.ng or message us on WhatsApp and our team will onboard you.",
  },
  {
    question: "Can Foodbyte deliver packages, not just food?",
    answer:
      "Absolutely. Beyond food delivery, Foodbyte offers package dispatch and last-mile logistics for individuals and businesses — on-demand or scheduled.",
  },
] as const;
