import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#faf7f0",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Foodbyte: Food, Groceries and Parcels Delivered in Maiduguri",
    template: "%s | Foodbyte",
  },
  description:
    "Skip the trip. Order from restaurants and grocery stores in Maiduguri, or send a parcel, and get it delivered to your door. Get the Foodbyte app on iPhone or Android.",
  keywords: [
    "food delivery Maiduguri",
    "order food online Maiduguri",
    "Foodbyte",
    "Foodbyte app",
    "package delivery Maiduguri",
    "delivery service Borno State",
    "restaurant delivery Nigeria",
    "last-mile logistics Nigeria",
    "grocery delivery Maiduguri",
    "food delivery app Maiduguri",
    "supermarket delivery Maiduguri",
    "parcel delivery Maiduguri",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Foodbyte: Food, Groceries and Parcels Delivered in Maiduguri",
    description:
      "Order from restaurants and stores in Maiduguri and get it delivered to your door. Get the Foodbyte app on iPhone and Android.",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Foodbyte: Food, Groceries and Parcels Delivered in Maiduguri",
    description:
      "Order from restaurants and stores in Maiduguri and get it delivered to your door. Get the Foodbyte app on iPhone and Android.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Safari on iPhone shows a "Get the app" banner (or "Open" when installed).
  itunes: { appId: site.appStoreId },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
