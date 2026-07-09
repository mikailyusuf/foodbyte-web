import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Foodbyte — Food Delivery & Logistics in Maiduguri, Nigeria",
    template: "%s | Foodbyte",
  },
  description:
    "Order food online from local vendors in Maiduguri, send packages across the city, and get reliable last-mile delivery. Download the Foodbyte app on iPhone or Android — delivery in 20–45 minutes.",
  keywords: [
    "food delivery Maiduguri",
    "order food online Maiduguri",
    "Foodbyte",
    "Foodbyte app",
    "package delivery Maiduguri",
    "delivery service Borno State",
    "restaurant delivery Nigeria",
    "last-mile logistics Nigeria",
    "dispatch rider Maiduguri",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Foodbyte — Food Delivery & Logistics in Maiduguri, Nigeria",
    description:
      "Food from local vendors, package dispatch and last-mile logistics — delivered fast in Maiduguri. Get the Foodbyte app on iPhone and Android.",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Foodbyte — Food Delivery & Logistics in Maiduguri, Nigeria",
    description:
      "Food from local vendors, package dispatch and last-mile logistics — delivered fast in Maiduguri. Get the Foodbyte app on iPhone and Android.",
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
  icons: {
    icon: "/favicon.ico",
    apple: "/logo192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
