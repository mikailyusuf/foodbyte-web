import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Partner from "@/components/Partner";
import DownloadCTA from "@/components/DownloadCTA";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { site, faqs } from "@/lib/site";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  telephone: `+${site.whatsappNumber}`,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.landmark}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: site.address.countryCode,
  },
  sameAs: [site.appStoreUrl, site.playStoreUrl],
};

const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  image: `${site.url}/logo.png`,
  url: site.url,
  email: site.email,
  telephone: `+${site.whatsappNumber}`,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.landmark}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: site.address.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  areaServed: { "@type": "City", name: "Maiduguri" },
  priceRange: "₦₦",
};

const mobileAppLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: `${site.name}: food, groceries and parcels delivered`,
  operatingSystem: "iOS, Android",
  applicationCategory: "FoodApplication",
  description: site.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
  installUrl: site.appUrl,
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationLd,
            localBusinessLd,
            mobileAppLd,
            faqLd,
          ]),
        }}
      />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <HowItWorks />
        <Partner />
        <DownloadCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
