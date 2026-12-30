"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/constant";
import MissionVission from "./MissionVission";
import Benefits from "./Benefits";
import ScanApp from "@/components/home/ScanApp";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/shared/PageHero";
import Stats from "./Stats";
import Testimonials from "./Testimonials";

const AboutContent = () => {
  return (
    <main className="w-full bg-white overflow-x-hidden">
      {/* Hero Section */}
      <PageHero
        image={images.abouthero}
        title="About Us"
        alt="About Oga Mechanic Global automotive platform in Nigeria"
      />

      {/* Our Story Section */}
      <section id="story" className="py-20 lg:py-28 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column - Editorial Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs">
                Our Story
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.1]">
                Built in Abuja to take the guesswork out of owning a car in Nigeria.
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed text-base sm:text-lg">
                <p>
                  Anyone who has owned a car in Nigeria knows the frustration: a sudden
                  breakdown far from home, uncertainty over whether a spare part is
                  genuine, or buying a used vehicle without knowing its real history.
                </p>
                <p>
                  Incorporated in Abuja in August 2022 as{" "}
                  <strong className="text-gray-900 font-semibold">
                    Oga Mechanic Global Concept Nigeria Limited
                  </strong>
                  , we set out to replace phone-number guesswork with one accountable
                  platform — uniting identity-verified mechanics, live repair tracking,
                  arrival verification codes, genuine OEM parts, instant VIN checks,
                  rentals, and 24/7 towing in a single app.
                </p>
              </div>
            </motion.div>

            {/* Right Column - App Visual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="lg:col-span-6 flex justify-center"
            >
              <div className="relative w-full max-w-[560px] flex items-center justify-center">
                <Image
                  src={images.heroImage}
                  alt="Oga Mechanic mobile app screens"
                  className="object-contain w-full h-auto drop-shadow-xl"
                />
              </div>
            </motion.div>
          </div>

          {/* Clean 3-Milestone Timeline */}
          <div className="mt-16 pt-12 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                phase: "2022 · Abuja, Nigeria",
                title: "The Beginning",
                detail:
                  "Founded in Abuja (RC 1965089) with a focused mission: connect stranded drivers and busy car owners with reliable, vetted mechanics.",
              },
              {
                phase: "Verification & Trust",
                title: "Setting a Higher Standard",
                detail:
                  "Introduced identity & workshop checks, one-time arrival verification codes, live repair milestones, and genuine OEM parts sourcing.",
              },
              {
                phase: "Today · Nationwide",
                title: "One Complete Auto Ecosystem",
                detail:
                  "Serving car owners, mechanics, auto merchants, and corporate fleets with repairs, Product Requests, VIN checks, rentals, and 24/7 towing.",
              },
            ].map((item) => (
              <div key={item.title} className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D30309]">
                  {item.phase}
                </p>
                <h3 className="text-lg font-bold text-gray-950">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Mission & Vision Section */}
      <MissionVission />

      {/* Benefits Section */}
      <div id="safety" className="scroll-mt-20">
        <Benefits />
      </div>

      {/* Testimonials Section */}
      <div id="reviews" className="scroll-mt-20">
        <Testimonials />
      </div>

      <ScanApp />

      <Footer />
    </main>
  );
};

export default AboutContent;
