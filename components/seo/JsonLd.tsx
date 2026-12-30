import { email, phone, socialLinks } from "@/constant/data";

const SITE_URL = "https://www.ogamechanic.org";

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: "No. 4, Panama Street, Elbe Close, Maitama",
  addressLocality: "Abuja",
  addressRegion: "Federal Capital Territory",
  postalCode: "900271",
  addressCountry: "NG",
};

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };

  return <JsonLdScript data={data} />;
}

const JsonLd = () => {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Oga Mechanic Global",
        legalName: "Oga Mechanic Global Concept Nigeria Limited",
        foundingDate: "2022-08-19",
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/opengraph-image`,
        },
        address: postalAddress,
        email,
        telephone: phone,
        description:
          "Nigeria's complete automotive and mobility ecosystem connecting car owners, verified mechanics, genuine OEM spare parts merchants, VIN history checks, rentals, and 24/7 towing.",
        sameAs: socialLinks.map((s) => s.href),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: phone,
          email,
          contactType: "customer service",
          areaServed: "NG",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "AutoRepair",
        "@id": `${SITE_URL}/#localbusiness`,
        name: "Oga Mechanic Global",
        legalName: "Oga Mechanic Global Concept Nigeria Limited",
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        telephone: phone,
        email,
        priceRange: "$$",
        address: postalAddress,
        geo: {
          "@type": "GeoCoordinates",
          latitude: 9.0882,
          longitude: 7.4934,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "17:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Abuja" },
          { "@type": "City", name: "Lagos" },
          { "@type": "Country", name: "Nigeria" },
        ],
        sameAs: socialLinks.map((s) => s.href),
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE_URL}/#app`,
        name: "Oga Mechanic",
        operatingSystem: "iOS, Android",
        applicationCategory: "UtilitiesApplication",
        url: SITE_URL,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "NGN",
        },
        description:
          "Book verified mechanics with live repair tracking, buy genuine OEM spare parts and inspected cars, post product requests, run VIN checks, rent vehicles, and request 24/7 towing in Nigeria.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Oga Mechanic Global",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-NG",
      },
    ],
  };

  return <JsonLdScript data={graph} />;
};

export default JsonLd;
