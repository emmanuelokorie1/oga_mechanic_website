import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { phone } from "@/constant/data";
import { routes } from "@/constant/routes";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

import screenOrderTracking from "@/assets/images/screens/screen-order-tracking.webp";
import cardVinCheck from "@/assets/images/services/card-vin-check.webp";
import cardTowing from "@/assets/images/services/card-towing.webp";

export const metadata: Metadata = {
  title: "Safety & Trust Standards",
  description:
    "How Oga Mechanic protects vehicle owners with verified mechanics, on-site arrival codes, live repair tracking, VIN history checks, and 24/7 roadside recovery.",
  alternates: {
    canonical: "/safety",
  },
  openGraph: {
    title: "Safety & Trust Standards | Oga Mechanic Global",
    description:
      "Verified mechanics, one-time arrival codes, live repair tracking, instant VIN checks, and 24/7 roadside recovery across Nigeria.",
    url: "https://www.ogamechanic.org/safety",
  },
};

const protocolSteps = [
  {
    number: "01",
    title: "Identity & Workshop Vetting",
    detail:
      "Every mechanic, spare parts merchant, and tow truck operator passes government ID verification and workshop or business inspection before receiving a single booking.",
  },
  {
    number: "02",
    title: "One-Time Arrival Verification Codes",
    detail:
      "When your assigned specialist arrives at your vehicle, you confirm their identity using a unique arrival code inside the app before any work starts.",
  },
  {
    number: "03",
    title: "Live Milestone Tracking & Fault Approval",
    detail:
      "Follow every stage in real time — from Specialist On The Way to Repair In Progress and Completed. Any additional fault or part cost requires your explicit in-app approval.",
  },
  {
    number: "04",
    title: "Repair Warranty & Encrypted Data",
    detail:
      "Eligible repairs carried out through verified mechanics are backed by warranty coverage, and your personal and vehicle data stays encrypted with full account deletion control.",
  },
];

export default function SafetyPage() {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Safety", path: "/safety" },
        ]}
      />
      <PageHero
        image={images.abouthero}
        title="Safety & Trust"
        alt="Oga Mechanic safety standards and mechanic verification"
      />

      {/* Editorial Split: Protocol Ledger + Real Live Tracking Screen */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            {/* Left: Narrative & Numbered Ledger */}
            <div className="lg:col-span-7">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-4">
                Safety Architecture
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.1] mb-6">
                Hand over your keys with proof, not guesswork.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-12 max-w-2xl">
                Every roadside rescue, workshop repair, and spare parts order on Oga
                Mechanic is built around verifiable checkpoints so you always know who is
                working on your car and what comes next.
              </p>

              <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
                {protocolSteps.map((step) => (
                  <div
                    key={step.number}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <span className="sm:col-span-2 font-mono text-sm font-bold text-[#D30309] pt-0.5">
                      {step.number}
                    </span>
                    <div className="sm:col-span-10 space-y-1.5">
                      <h3 className="text-lg font-bold text-gray-950">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Actual App Tracking Screen */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[330px] rounded-[2.5rem] bg-[#0B0F17] p-3 shadow-[0_30px_70px_rgba(15,23,42,0.18)] ring-1 ring-black/10">
                <div className="relative w-full h-[545px] overflow-hidden rounded-[2rem] bg-white">
                  <Image
                    src={screenOrderTracking}
                    alt="Oga Mechanic live repair tracking and arrival verification screen"
                    fill
                    sizes="330px"
                    className="object-contain object-top"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4 text-center max-w-xs">
                Real-time job milestones and verification checkpoints inside the Oga
                Mechanic app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Visual Guarantees Band */}
      <section className="bg-[#0B0F17] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
                Beyond The Workshop
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Protection on the road and in the marketplace.
              </h2>
            </div>
            <Link
              href={routes.services}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors"
            >
              <span>Explore all services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href={`${routes.services}#vin-check`}
              className="group relative h-[360px] rounded-2xl overflow-hidden bg-gray-900"
            >
              <Image
                src={cardVinCheck}
                alt="VIN history verification and genuine OEM parts"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400 mb-2">
                  Parts &amp; Vehicle Integrity
                </p>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Instant VIN Checks &amp; Verified OEM Merchants
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed max-w-md">
                  Verify factory specs, recalls, and service history before buying a
                  car, and source genuine parts directly from vetted sellers.
                </p>
              </div>
            </Link>

            <Link
              href={`${routes.services}#towing`}
              className="group relative h-[360px] rounded-2xl overflow-hidden bg-gray-900"
            >
              <Image
                src={cardTowing}
                alt="24/7 emergency roadside towing and recovery"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400 mb-2">
                  Roadside Recovery
                </p>
                <h3 className="text-2xl font-bold text-white mb-2">
                  24/7 Emergency Towing &amp; Dispatch Support
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed max-w-md">
                  Break down late at night or on an expressway? Verified flatbed tow
                  trucks reach your GPS pin and move your vehicle safely.
                </p>
              </div>
            </Link>
          </div>

          {/* Sharp Architectural Emergency Strip */}
          <div className="mt-12 pt-10 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-400 mb-1">
                Safety &amp; Dispatch Desk
              </p>
              <p className="text-lg text-white font-medium">
                Need immediate assistance with an active booking or safety report?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D30309] hover:bg-[#b50208] text-white text-sm font-semibold transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call {phone}</span>
              </a>
              <Link
                href={routes.contact}
                className="text-sm font-semibold text-white/80 hover:text-white underline underline-offset-4"
              >
                Report an issue
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ScanApp />
      <Footer />
    </main>
  );
}
