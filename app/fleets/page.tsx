import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { email, phone } from "@/constant/data";
import { routes } from "@/constant/routes";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd, JsonLdScript } from "@/components/seo/JsonLd";

import cardRentals from "@/assets/images/services/card-rentals.webp";

export const metadata: Metadata = {
  title: "Corporate & Fleet Solutions",
  description:
    "Keep your corporate, logistics, and delivery fleets on the road across Nigeria with Oga Mechanic Global — preventive maintenance, genuine OEM parts, and 24/7 priority towing.",
  alternates: {
    canonical: "/fleets",
  },
  openGraph: {
    title: "Corporate & Fleet Solutions | Oga Mechanic Global",
    description:
      "Preventive maintenance, genuine OEM spare parts procurement, unified repair logs, and 24/7 priority towing for Nigerian fleets.",
    url: "https://www.ogamechanic.org/fleets",
  },
};

const fleetSectors = [
  {
    tag: "Logistics & Delivery",
    title: "Delivery Vans & Commercial Fleets",
    summary:
      "Minimize downtime across high-mileage delivery vans and commercial vehicles with scheduled preventive servicing and rapid roadside dispatch.",
    image: cardRentals,
  },
  {
    tag: "Corporate & Dealerships",
    title: "Executive Pools & Auto Dealerships",
    summary:
      "Pre-sale inspections, instant VIN checks, genuine OEM spare parts procurement, and transparent repair logs for every vehicle in your inventory.",
    image: images.mechanic,
  },
];

const fleetCapabilities = [
  {
    number: "01",
    title: "Scheduled Preventive Maintenance",
    detail:
      "Set routine servicing intervals across your fleet so oil changes, brake replacements, and diagnostics happen before unexpected breakdowns.",
  },
  {
    number: "02",
    title: "24/7 Priority Roadside Towing & Rescue",
    detail:
      "When a driver stalls on a delivery route, our verified mechanics and flatbed tow trucks are dispatched directly to their GPS pin.",
  },
  {
    number: "03",
    title: "Genuine OEM Spare Parts Procurement",
    detail:
      "Source verified parts matched to your vehicles' VINs without risking counterfeit components or inflated workshop markups.",
  },
  {
    number: "04",
    title: "Unified Repair Logs & Cost Control",
    detail:
      "Track every vehicle's full maintenance history, approve extra repair findings digitally, and simplify monthly fleet accounting.",
  },
];

const fleetServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Corporate & Fleet Vehicle Maintenance Solutions",
  serviceType: "Fleet Maintenance, OEM Parts Procurement & 24/7 Roadside Recovery",
  provider: {
    "@id": "https://www.ogamechanic.org/#organization",
  },
  areaServed: "NG",
  url: "https://www.ogamechanic.org/fleets",
  description:
    "Scheduled preventive maintenance, 24/7 priority roadside towing, genuine OEM spare parts sourcing, and unified repair cost tracking for logistics, delivery, and corporate fleets in Nigeria.",
};

export default function FleetsPage() {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Fleet Solutions", path: "/fleets" },
        ]}
      />
      <JsonLdScript data={fleetServiceSchema} />
      <PageHero
        image={images.abouthero}
        title="Corporate & Fleet Solutions"
        alt="Oga Mechanic corporate fleet maintenance and logistics support"
      />

      {/* Photographic Sector Split */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
                Oga Mechanic for Business
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.1]">
                Less downtime. Clearer maintenance costs across every vehicle.
              </h2>
            </div>
            <a
              href={`mailto:${email}?subject=Fleet%20Partnership%20Inquiry`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D30309] hover:bg-[#b50208] text-white text-sm font-semibold transition-colors w-fit shrink-0"
            >
              <span>Request a Fleet Proposal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fleetSectors.map((sector) => (
              <div
                key={sector.title}
                className="group relative h-[380px] rounded-2xl overflow-hidden bg-gray-900"
              >
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400 mb-2">
                    {sector.tag}
                  </p>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed max-w-lg">
                    {sector.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Sticky Fleet Capabilities Section */}
      <section className="bg-[#050505] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
            <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-4 flex items-center gap-2">
                <span className="w-7 h-0.5 bg-[#D30309] inline-block" />
                What&apos;s Included
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
                Built for Nigerian fleet operators who can&apos;t afford idle vehicles.
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8">
                Whether you manage 5 company cars in Abuja or 50 logistics vans across
                multiple states, our operations team builds a maintenance and recovery
                plan around your routes.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-950 hover:bg-gray-100 text-sm font-semibold transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call {phone}</span>
                </a>
                <Link
                  href={routes.contact}
                  className="inline-flex items-center px-6 py-3 rounded-full border border-white/20 hover:border-white/40 text-white text-sm font-semibold transition-colors"
                >
                  Contact Enterprise Desk
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {fleetCapabilities.map((item) => (
                <div
                  key={item.number}
                  className="py-8 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start"
                >
                  <span className="font-mono text-2xl font-bold text-[#D30309] shrink-0">
                    {item.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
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
