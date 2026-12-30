import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { email } from "@/constant/data";
import { routes } from "@/constant/routes";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Oga Mechanic Global and help build Africa's leading automotive care, marketplace, and mobility ecosystem in Nigeria.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers | Oga Mechanic Global",
    description:
      "Explore engineering, operations, marketplace partnerships, and support roles at Oga Mechanic Global in Abuja and across Nigeria.",
    url: "https://www.ogamechanic.org/careers",
  },
};

const principles = [
  {
    number: "01",
    title: "Real-world reliability",
    body: "We build for drivers stuck on busy expressways and mechanics running real workshops — reliability beats flash every time.",
  },
  {
    number: "02",
    title: "Small teams, real ownership",
    body: "Engineers, operators, and support leads ship directly to users across Abuja, Lagos, and expanding Nigerian cities.",
  },
  {
    number: "03",
    title: "Trust in every interaction",
    body: "From arrival verification codes to genuine OEM parts sourcing, every feature is measured by how safe and clear it feels.",
  },
];

const openRoles = [
  {
    title: "Mobile Engineer (React Native / Flutter)",
    department: "Engineering",
    location: "Abuja / Remote (Nigeria)",
    type: "Full-time",
    summary:
      "Build fast booking flows, live repair milestone tracking, and marketplace experiences across iOS and Android.",
  },
  {
    title: "Mechanic Network & Operations Lead",
    department: "Operations",
    location: "Abuja, FCT",
    type: "Full-time",
    summary:
      "Onboard, verify, and support workshops, independent mechanics, and 24/7 towing partners while maintaining quality standards.",
  },
  {
    title: "Auto Marketplace & Merchant Partnerships",
    department: "Growth",
    location: "Abuja / Lagos",
    type: "Full-time",
    summary:
      "Partner with genuine OEM spare parts merchants, dealerships, and rental fleets to expand verified inventory nationwide.",
  },
  {
    title: "Customer Experience & Roadside Dispatch Specialist",
    department: "Support",
    location: "Abuja, FCT",
    type: "Full-time",
    summary:
      "Assist vehicle owners with bookings, live towing dispatch, order inquiries, and post-repair quality follow-ups.",
  },
];

const jobsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Open Roles at Oga Mechanic Global",
  itemListElement: openRoles.map((role, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "JobPosting",
      title: role.title,
      description: role.summary,
      employmentType: "FULL_TIME",
      hiringOrganization: {
        "@type": "Organization",
        name: "Oga Mechanic Global Concept Nigeria Limited",
        sameAs: "https://www.ogamechanic.org",
      },
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Abuja",
          addressRegion: "Federal Capital Territory",
          addressCountry: "NG",
        },
      },
    },
  })),
};

export default function CareersPage() {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]}
      />
      <JsonLdScript data={jobsSchema} />
      <PageHero
        image={images.abouthero}
        title="Careers"
        alt="Careers at Oga Mechanic Global"
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          {/* Editorial Manifesto Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 mb-16 border-b border-gray-200">
            <div className="lg:col-span-5">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
                Work With Us
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.08]">
                Build the infrastructure behind African car ownership.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-6 space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                Oga Mechanic Global Concept Nigeria Limited connects vehicle owners,
                verified mechanics, spare parts merchants, and towing operators inside
                one dependable platform. We are looking for thoughtful builders and
                operators who care about fixing everyday mobility problems.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
                {principles.map((p) => (
                  <div key={p.number} className="space-y-2">
                    <span className="font-mono text-xs font-bold text-[#D30309]">
                      {p.number}
                    </span>
                    <h3 className="text-sm font-bold text-gray-950">{p.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Open Roles Directory */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-2xl font-bold text-gray-950 tracking-tight">
                Open Roles
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Don&apos;t see a role that matches your background? Send your CV and a
                short note to{" "}
                <a
                  href={`mailto:${email}?subject=General%20Career%20Application`}
                  className="text-[#D30309] font-semibold hover:underline"
                >
                  {email}
                </a>
                .
              </p>
              <div className="pt-2">
                <Link
                  href={routes.mechanicCenter}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 hover:text-[#D30309] transition-colors"
                >
                  <span>Looking to join as a mechanic or merchant?</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-gray-200 border-t border-b border-gray-200">
              {openRoles.map((role) => (
                <a
                  key={role.title}
                  href={`mailto:${email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                  className="group py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:bg-gray-50/70 -mx-4 px-4 rounded-xl transition-colors"
                >
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500">
                      <span className="font-bold uppercase tracking-wider text-[#D30309]">
                        {role.department}
                      </span>
                      <span>•</span>
                      <span>{role.location}</span>
                      <span>•</span>
                      <span>{role.type}</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-950 group-hover:text-[#D30309] transition-colors">
                      {role.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {role.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 group-hover:text-[#D30309] shrink-0">
                    <span>Apply</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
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
