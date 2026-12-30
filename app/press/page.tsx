import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { address, email, phone } from "@/constant/data";
import { routes } from "@/constant/routes";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Press & Media",
  description:
    "Official press room, company boilerplate, verified factsheet, and media contact details for Oga Mechanic Global Concept Nigeria Limited.",
  alternates: {
    canonical: "/press",
  },
  openGraph: {
    title: "Press & Media | Oga Mechanic Global",
    description:
      "Official company boilerplate, factsheet, and media contact details for Oga Mechanic Global Concept Nigeria Limited.",
    url: "https://www.ogamechanic.org/press",
  },
};

const milestones = [
  {
    label: "Platform Ecosystem",
    title: "All-in-One Automotive & Mobility Super App",
    summary:
      "Connects Nigerian vehicle owners with verified mechanics, genuine OEM spare parts merchants, inspected car sales, reverse Product Requests, instant VIN checks, rentals, and 24/7 towing vans.",
  },
  {
    label: "Verification & Safety",
    title: "Live Repair Milestones & On-Site Arrival Codes",
    summary:
      "Every mechanic booking includes identity checks, real-time job tracking from dispatch to completion, and one-time arrival verification codes.",
  },
  {
    label: "Marketplace",
    title: "Reverse Product Requests & Instant VIN History Reports",
    summary:
      "Buyers can post hard-to-find spare part or car requests with their budget to receive direct merchant offers, and verify any vehicle's factory specs and recall history via VIN.",
  },
];

export default function PressPage() {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Press", path: "/press" },
        ]}
      />
      <PageHero
        image={images.abouthero}
        title="Press & Newsroom"
        alt="Oga Mechanic Global press and media room"
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Left 8 Columns: Official Boilerplate & Platform Highlights */}
            <div className="lg:col-span-8 space-y-16">
              <div>
                <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
                  Official Boilerplate
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight leading-tight mb-6">
                  About Oga Mechanic Global
                </h2>
                <div className="space-y-4 text-base sm:text-lg text-gray-600 leading-relaxed">
                  <p>
                    Oga Mechanic Global Concept Nigeria Limited is an automotive
                    technology and mobility company headquartered in Abuja, Nigeria.
                    Incorporated in August 2022, the company unifies verified auto
                    repairs, 24/7 roadside towing, genuine OEM spare parts, inspected
                    car sales, VIN history checks, and vehicle rentals inside a single
                    mobile platform.
                  </p>
                  <p>
                    Journalists, editors, and event organizers are welcome to contact
                    our communications desk for executive interviews, product demos,
                    high-resolution brand marks, or verified company data.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-950 mb-6">
                  Key Story Angles &amp; Platform Highlights
                </h3>
                <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
                  {milestones.map((item) => (
                    <div key={item.title} className="py-6 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D30309]">
                        {item.label}
                      </p>
                      <h4 className="text-lg font-bold text-gray-950">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 4 Columns: Sticky Factsheet & Media Desk */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 border border-gray-200 rounded-2xl p-7 space-y-6 bg-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D30309] mb-1">
                    Company Factsheet
                  </p>
                  <h3 className="text-lg font-bold text-gray-950">
                    Quick Reference
                  </h3>
                </div>

                <dl className="divide-y divide-gray-100 text-sm">
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Legal Name
                    </dt>
                    <dd className="text-gray-900 font-medium mt-0.5">
                      Oga Mechanic Global Concept Nigeria Limited
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Incorporated
                    </dt>
                    <dd className="text-gray-900 font-medium mt-0.5">
                      August 19, 2022 (RC 1965089)
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Headquarters
                    </dt>
                    <dd className="text-gray-900 font-medium mt-0.5">{address}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Press Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${email}?subject=Press%20%26%20Media%20Inquiry`}
                        className="text-[#D30309] font-semibold hover:underline"
                      >
                        {email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Phone
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${phone}`}
                        className="text-gray-900 font-medium hover:text-[#D30309]"
                      >
                        {phone}
                      </a>
                    </dd>
                  </div>
                </dl>

                <Link
                  href={routes.contact}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gray-950 hover:bg-[#D30309] text-white text-sm font-semibold transition-colors"
                >
                  <span>Contact Media Desk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ScanApp />
      <Footer />
    </main>
  );
}
