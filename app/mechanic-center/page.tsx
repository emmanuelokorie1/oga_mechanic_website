import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import { routes } from "@/constant/routes";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

import cardOemParts from "@/assets/images/services/card-oem-parts.webp";
import cardTowing from "@/assets/images/services/card-towing.webp";

export const metadata: Metadata = {
  title: "Mechanic & Partner Center",
  description:
    "Grow your automotive business with Oga Mechanic Global. Join as a verified mechanic, OEM spare parts merchant, car rental host, or 24/7 towing operator in Nigeria.",
  alternates: {
    canonical: "/mechanic-center",
  },
  openGraph: {
    title: "Mechanic & Partner Center | Oga Mechanic Global",
    description:
      "Join Oga Mechanic as a verified mechanic, genuine OEM parts merchant, rental host, or 24/7 towing operator in Nigeria.",
    url: "https://www.ogamechanic.org/mechanic-center",
  },
};

const partnerTracks = [
  {
    tag: "Workshops & Mobile Mechanics",
    title: "Verified Mechanics",
    summary:
      "Receive steady repair, servicing, and diagnostics bookings from nearby vehicle owners with clear job milestones and timely payouts.",
    image: images.mechanic,
  },
  {
    tag: "Spare Parts & Dealerships",
    title: "Auto Merchants",
    summary:
      "List genuine OEM spare parts and inspected cars, and send direct price offers to buyers posting live Product Requests.",
    image: cardOemParts,
  },
  {
    tag: "Recovery Fleets",
    title: "24/7 Towing Operators",
    summary:
      "Accept roadside breakdown dispatches around the clock with exact customer GPS pins and transparent route pricing.",
    image: cardTowing,
  },
];

const onboardingSteps = [
  {
    number: "01",
    title: "Create your partner profile",
    detail:
      "Download the Oga Mechanic app, create your account, and apply for your partner role: Verified Mechanic, Auto Merchant, Rental Host, or Towing Operator.",
  },
  {
    number: "02",
    title: "Pass identity & workshop verification",
    detail:
      "Upload your valid government ID, workshop or store details, and vehicle specialties so our operations team can verify your account.",
  },
  {
    number: "03",
    title: "Accept nearby jobs & product requests",
    detail:
      "Receive live booking alerts, confirm customer arrival codes on-site, and log repair stages or parts orders transparently in-app.",
  },
  {
    number: "04",
    title: "Earn reliable payouts & build ratings",
    detail:
      "Get paid promptly after completed jobs and grow repeat business through verified customer reviews.",
  },
];

export default function MechanicCenterPage() {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Mechanic Center", path: "/mechanic-center" },
        ]}
      />
      <PageHero
        image={images.homeHero}
        title="Mechanic & Partner Center"
        alt="Oga Mechanic Partner Center for mechanics, workshops, and merchants"
      />

      {/* Photographic Partner Tracks */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
                Partner Network
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.1]">
                More verified jobs. Less time chasing customers.
              </h2>
            </div>
            <Link
              href={routes.signup}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D30309] hover:bg-[#b50208] text-white text-sm font-semibold transition-colors w-fit shrink-0"
            >
              <span>Apply as a Partner</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnerTracks.map((track) => (
              <div
                key={track.title}
                className="group relative h-[400px] rounded-2xl overflow-hidden bg-gray-900"
              >
                <Image
                  src={track.image}
                  alt={track.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-red-400 mb-2">
                    {track.tag}
                  </p>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {track.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {track.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Sticky Onboarding Rail (matches OurServices design language) */}
      <section className="bg-[#050505] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
            <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-4 flex items-center gap-2">
                <span className="w-7 h-0.5 bg-[#D30309] inline-block" />
                Onboarding
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
                From signup to your first verified booking.
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8">
                We keep onboarding straightforward while maintaining strict verification
                standards that earn vehicle owners&apos; trust across Abuja, Lagos, and
                growing Nigerian cities.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={routes.signup}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-950 hover:bg-gray-100 text-sm font-semibold transition-colors"
                >
                  <span>Start Registration</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href={routes.contact}
                  className="inline-flex items-center px-6 py-3 rounded-full border border-white/20 hover:border-white/40 text-white text-sm font-semibold transition-colors"
                >
                  Fleet / Workshop Inquiry
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {onboardingSteps.map((step) => (
                <div
                  key={step.number}
                  className="py-8 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start"
                >
                  <span className="font-mono text-2xl font-bold text-[#D30309] shrink-0">
                    {step.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {step.detail}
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
