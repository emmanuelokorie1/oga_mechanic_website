import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Auto Services — Mechanics, Towing, Car Sales & Rentals",
  description:
    "Explore Oga Mechanic Global services in Nigeria: verified mechanic repairs and diagnostics, 24/7 emergency car towing, vehicle & spare parts marketplace, car rentals, rides, and expert auto support.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Auto Services | Oga Mechanic Global",
    description:
      "Verified auto repairs, 24/7 towing, vehicle & spare parts marketplace, car rentals, ride services, and real-time expert support in Nigeria.",
    url: "https://www.ogamechanic.org/services",
  },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Oga Mechanic Global Automotive Services",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Service",
        name: "Vehicle Marketplace",
        description:
          "Buy and sell quality vehicles and genuine spare parts from trusted sellers, or participate in car bidding.",
        areaServed: "NG",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Service",
        name: "Vehicle Care & Support",
        description:
          "Connect with verified mechanics for repairs, servicing, diagnostics, and routine maintenance with repair history tracking.",
        areaServed: "NG",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Service",
        name: "Mobility & Ride Services",
        description:
          "Book safe, reliable rides with verified drivers for daily commutes and special trips.",
        areaServed: "NG",
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Service",
        name: "Car Rentals",
        description:
          "Flexible short-term and long-term vehicle rentals with transparent pricing and easy booking.",
        areaServed: "NG",
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Service",
        name: "Expert Auto Support",
        description:
          "Chat with automobile specialists in real time for diagnostics guidance and maintenance tips.",
        areaServed: "NG",
      },
    },
    {
      "@type": "ListItem",
      position: 6,
      item: {
        "@type": "Service",
        name: "24/7 Car Towing Services",
        description:
          "Fast emergency roadside assistance and professional tow truck dispatch anywhere you are stranded.",
        areaServed: "NG",
      },
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <JsonLdScript data={servicesSchema} />
      <ServicesContent />
    </>
  );
}
