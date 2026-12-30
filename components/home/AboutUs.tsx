"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { images } from "@/constant";
import { routes } from "@/constant/routes";

const stats = [
  { value: "24/7", label: "Mechanic & towing" },
  { value: "100%", label: "Verified providers" },
  { value: "OEM", label: "Genuine parts" },
  { value: "4-in-1", label: "Auto platform" },
];

const AboutUs = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: Story Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-[48%]"
          >
            <div className="relative w-full h-[360px] sm:h-[440px] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <Image
                src={images.mechanic}
                alt="Verified Oga Mechanic technician at work"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

              {/* Compact Visual Proof Caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 shadow-lg">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#D30309] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-950 leading-tight">
                    Vetted &amp; Identity-Verified
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Every mechanic, parts merchant, and rental partner is screened.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Direct Story & Proof Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="w-full lg:w-[52%]"
          >
            <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
              About Oga Mechanic
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.1] mb-5">
              Car care without the guesswork.
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              We connect vehicle owners across Nigeria with vetted mechanics, genuine OEM spare parts, inspected cars, and 24/7 towing in one transparent app.
            </p>

            {/* Compact 4-Stat Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 border-y border-gray-100 mb-8">
              {stats.map((stat, index) => (
                <div key={stat.label}>
                  <div
                    className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                      index === 0 ? "text-[#D30309]" : "text-gray-950"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link
              href={`${routes.about}#story`}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#D30309] text-white text-sm font-semibold transition-colors duration-200"
            >
              <span>Our Story</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;