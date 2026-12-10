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
          "Africa's complete automotive and mobility ecosystem connecting car owners, drivers, verified mechanics, towing services, spare parts, rentals, and car sales in Nigeria.",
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
        areaServed: {
          "@type": "Country",
          name: "Nigeria",
        },
        sameAs: socialLinks.map((s) => s.href),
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
