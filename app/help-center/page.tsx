import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { email, phone } from "@/constant/data";
import { routes } from "@/constant/routes";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Get answers and support for Oga Mechanic bookings, verified mechanics, spare parts orders, VIN checks, car rentals, towing, and account management.",
  alternates: {
    canonical: "/help-center",
  },
  openGraph: {
    title: "Help Center | Oga Mechanic Global",
    description:
      "Find guides and direct support for mechanic bookings, spare parts orders, VIN checks, car rentals, towing, and account management.",
    url: "https://www.ogamechanic.org/help-center",
  },
};

const directoryGroups = [
  {
    category: "Repairs & Roadside",
    summary: "Mechanic bookings, live job tracking, and 24/7 towing recovery.",
    links: [
      { label: "Book a verified mechanic", href: `${routes.services}#find-mechanic` },
      { label: "Request 24/7 emergency towing", href: `${routes.services}#towing` },
      { label: "Arrival verification codes & safety", href: routes.safety },
      { label: "Booking & warranty FAQs", href: `${routes.contact}#faq` },
    ],
  },
  {
    category: "Marketplace, Parts & VIN",
    summary: "Genuine OEM spare parts, inspected cars, and reverse Product Requests.",
    links: [
      { label: "Shop spare parts & inspected cars", href: `${routes.services}#spare-parts` },
      { label: "Post a Product Request or run a VIN check", href: `${routes.services}#product-requests` },
      { label: "Vehicle rentals (self-drive & chauffeured)", href: `${routes.services}#vehicle-rentals` },
      { label: "Car buying & maintenance guides", href: routes.blog },
    ],
  },
  {
    category: "Mechanics & Merchants",
    summary: "Partner onboarding, verification requirements, and payouts.",
    links: [
      { label: "Visit the Mechanic & Partner Center", href: routes.mechanicCenter },
      { label: "Register a partner account", href: routes.signup },
      { label: "Fleet & workshop partnership inquiries", href: routes.contact },
    ],
  },
  {
    category: "Account, Privacy & Legal",
    summary: "Manage your personal data, policies, or permanent account deletion.",
    links: [
      { label: "Delete your account & data", href: routes.deleteAccount },
      { label: "Privacy Policy", href: routes.privacy },
      { label: "Terms of Service", href: routes.terms },
    ],
  },
];

export default function HelpCenterPage() {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Help Center", path: "/help-center" },
        ]}
      />
      <PageHero
        image={images.contactHero}
        title="Help Center"
        alt="Oga Mechanic Help Center and customer support"
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 mb-14 border-b border-gray-200">
            <div className="max-w-2xl">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
                Support Directory
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-tight">
                Find the right page or reach our team directly.
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={routes.contact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D30309] hover:bg-[#b50208] text-white text-sm font-semibold transition-colors"
              >
                <span>Message Support</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center px-6 py-3 rounded-full border border-gray-300 hover:border-gray-950 text-gray-900 text-sm font-semibold transition-colors"
              >
                Call {phone}
              </a>
            </div>
          </div>

          {/* Clean 2-Column Support Directory */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
            {directoryGroups.map((group) => (
              <div key={group.category} className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-950">
                    {group.category}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{group.summary}</p>
                </div>

                <ul className="divide-y divide-gray-200 border-t border-b border-gray-200">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group py-4 flex items-center justify-between gap-4 text-sm font-medium text-gray-800 hover:text-[#D30309] transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#D30309] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Direct Support Strip */}
          <div className="mt-16 pt-10 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-gray-600">
            <p>
              Support hours: <strong className="text-gray-950">Mon–Fri, 8:00am – 5:00pm WAT</strong>{" "}
              (24/7 dispatch for active roadside towing).
            </p>
            <a
              href={`mailto:${email}`}
              className="font-semibold text-[#D30309] hover:underline"
            >
              {email}
            </a>
          </div>
        </div>
      </section>

      <ScanApp />
      <Footer />
    </main>
  );
}
