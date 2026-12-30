import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Auto Services — Mechanics, OEM Parts, VIN Checks, Rentals & Towing",
  description:
    "Explore Oga Mechanic Global services in Nigeria: verified mechanic repairs with live tracking, genuine OEM spare parts & car sales, Product Requests, instant VIN checks, car rentals, and 24/7 towing.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Auto Services | Oga Mechanic Global",
    description:
      "Verified mechanics, genuine OEM spare parts, Product Requests, instant VIN history checks, car rentals, and 24/7 emergency towing in Nigeria.",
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
        name: "Product Requests & VIN Checks",
        description:
          "Post a product request with your budget to receive direct offers from verified auto merchants, and run instant VIN checks for factory specs, recalls, and vehicle history.",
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
