import type { Metadata } from "next";
import ContactUs from "@/app/contact/ContactUs";
import FAQ from "./FAQ";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { faqData } from "@/constant/data";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Contact Us & FAQs",
  description:
    "Get in touch with Oga Mechanic Global in Lagos, Nigeria. Reach our support team by phone or email, send us a message, or browse frequently asked questions.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us & FAQs | Oga Mechanic Global",
    description:
      "Contact Oga Mechanic Global support in Nigeria or find answers to common questions about booking mechanics, repair warranties, and 24/7 roadside assistance.",
    url: "https://www.ogamechanic.org/contact",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const ContactPage = () => {
  return (
    <main className="w-full bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
      <JsonLdScript data={faqSchema} />
      <ContactUs />
      <FAQ />
      <ScanApp />
      <Footer />
    </main>
  );
};

export default ContactPage;
