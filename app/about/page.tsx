import type { Metadata } from "next";
import AboutContent from "./AboutContent";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Oga Mechanic Global — Nigeria's all-in-one automobile platform connecting car owners, drivers, verified mechanics, and auto merchants.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Oga Mechanic Global",
    description:
      "Learn how Oga Mechanic Global simplifies vehicle ownership, trusted mechanic access, car sales, rentals, and roadside support in Nigeria.",
    url: "https://www.ogamechanic.org/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <AboutContent />
    </>
  );
}
