import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { routes } from "@/constant/routes";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Pricing & Seller Plans",
  description:
    "Transparent pricing for Oga Mechanic Global. Free for vehicle owners, flexible in-app seller plans for auto merchants and rental hosts, and custom fleet packages in Nigeria.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing & Seller Plans | Oga Mechanic Global",
    description:
      "Free for vehicle owners, flexible in-app seller plans for auto merchants and rental hosts, and custom corporate fleet packages.",
    url: "https://www.ogamechanic.org/pricing",
  },
};

const plans = [
  {
    audience: "Vehicle Owners",
    name: "Personal",
    priceLabel: "₦0 / month",
    priceNote:
      "Completely free to join. Pay only for the repairs, spare parts, or vehicle rentals you book.",
    featured: false,
    features: [
      "Book verified roadside & workshop mechanics",
      "Live repair tracking & arrival verification codes",
      "Post Product Requests & receive merchant offers",
      "Browse genuine OEM spare parts & inspected cars",
      "Run free instant VIN history checks",
      "24/7 emergency towing dispatch",
    ],
    ctaLabel: "Create Free Account",
    ctaHref: routes.signup,
  },
  {
    audience: "Auto Merchants & Rental Hosts",
    name: "Seller Plan",
    priceLabel: "₦15,000 / month",
    priceNote:
      "Your first 2 listings are free. Subscribe inside the app for unlimited parts, cars, or rental uploads.",
    featured: true,
    features: [
      "2 free starter listings before you pay a kobo",
      "Unlimited genuine OEM spare parts & inspected cars",
      "List self-drive or chauffeured rental vehicles",
      "Respond directly to live buyer Product Requests",
      "Verified storefront profile with reviews & followers",
      "Cancel or renew anytime from your in-app dashboard",
    ],
    ctaLabel: "Start Selling in the App",
    ctaHref: routes.signup,
  },
  {
    audience: "Certified Mechanics & Corporate Fleets",
    name: "Mechanics & Fleets",
    priceLabel: "20% per job",
    priceNote:
      "₦0/month for verified mechanics. A flat 20% platform fee applies only on completed jobs. Custom quotes for fleets.",
    featured: false,
    features: [
      "₦0 monthly subscription for verified mechanics",
      "Flat 20% platform fee only when you complete a job",
      "Structured job milestones & arrival safety codes",
      "Transparent in-app extra fault approvals & payouts",
      "Custom multi-vehicle maintenance for corporate fleets",
      "Priority 24/7 roadside towing & bulk OEM sourcing",
    ],
    ctaLabel: "Explore Partner Center",
    ctaHref: routes.mechanicCenter,
  },
];

const billingPrinciples = [
  {
    number: "01",
    title: "₦0 monthly fee for vehicle owners and mechanics",
    detail:
      "Vehicle owners use Oga Mechanic free and pay only for bookings. Verified mechanics pay no monthly subscription, with a flat 20% platform commission taken only from completed repair jobs.",
  },
  {
    number: "02",
    title: "2 free uploads, then ₦15,000/month for sellers",
    detail:
      "Verified spare parts merchants, car dealers, and rental hosts get 2 free listings to try the platform, then ₦15,000/month inside the app for unlimited listings.",
  },
  {
    number: "03",
    title: "Upfront approval before extra repair work",
    detail:
      "If a mechanic discovers an additional fault during diagnosis, you review and approve the update inside the app before any extra charge is added.",
  },
  {
    number: "04",
    title: "Clear daily rates on rentals & towing",
    detail:
      "Self-drive and chauffeured rentals display transparent daily rates upfront, and roadside towing quotes are shown clearly before dispatch.",
  },
];

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Oga Mechanic Plans & Pricing",
  url: "https://www.ogamechanic.org/pricing",
  itemListElement: plans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: plan.priceNote,
    priceCurrency: "NGN",
    ...(plan.name === "Personal" ? { price: "0" } : {}),
  })),
};

export default function PricingPage() {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Pricing & Plans", path: "/pricing" },
        ]}
      />
      <JsonLdScript data={pricingSchema} />
      <PageHero
        image={images.car}
        title="Pricing & Seller Plans"
        alt="Oga Mechanic pricing and seller plans"
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
              Transparent Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.1] mb-4">
              Free for car owners. Built to scale with partners.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Whether you own one personal car, run an auto parts store, or manage a
              delivery fleet, Oga Mechanic keeps pricing clear and predictable.
            </p>
          </div>

          {/* 3-Column Architectural Tier Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl p-8 border transition-shadow ${
                  plan.featured
                    ? "bg-[#0B0F17] text-white border-[#0B0F17] shadow-[0_24px_60px_rgba(15,23,42,0.18)]"
                    : "bg-white text-gray-950 border-gray-200"
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-[0.16em] mb-3 ${
                      plan.featured ? "text-red-400" : "text-[#D30309]"
                    }`}
                  >
                    {plan.audience}
                  </p>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="pt-4 pb-6 mb-6 border-b border-current/10">
                    <p className="text-3xl font-bold tracking-tight">
                      {plan.priceLabel}
                    </p>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        plan.featured ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {plan.priceNote}
                    </p>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 text-sm leading-snug"
                      >
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            plan.featured ? "text-red-400" : "text-[#D30309]"
                          }`}
                        />
                        <span
                          className={
                            plan.featured ? "text-gray-200" : "text-gray-700"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.ctaHref}
                  className={`inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold transition-colors ${
                    plan.featured
                      ? "bg-[#D30309] hover:bg-[#b50208] text-white"
                      : "bg-gray-950 hover:bg-[#D30309] text-white"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* Hairline-Divided Billing Principles */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs">
                How Billing Works
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight">
                No hidden fees, no surprise workshop bills.
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Have a question about seller plans or corporate billing?{" "}
                <Link
                  href={routes.contact}
                  className="text-[#D30309] font-semibold hover:underline"
                >
                  Contact our team
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-gray-200 border-t border-b border-gray-200">
              {billingPrinciples.map((item) => (
                <div
                  key={item.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <span className="sm:col-span-2 font-mono text-sm font-bold text-[#D30309] pt-0.5">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h4 className="text-base font-bold text-gray-950">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ScanApp />
      <Footer />
    </main>
  );
}
