"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, MapPin, BadgeCheck } from "lucide-react";
import { videos, images } from "@/constant";
import ComingSoonModal from "@/components/ui/ComingSoonModal";
import { routes } from "@/constant/routes";

const trustHighlights = [
  { icon: ShieldCheck, label: "Verified Mechanics" },
  { icon: MapPin, label: "Live Repair Tracking" },
  { icon: BadgeCheck, label: "Genuine OEM Parts" },
];

const Hero1 = () => {
  const [showModal, setShowModal] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#0B0F17]">
      {/* Fallback Hero Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={images.homeHero}
          alt="Mechanic working on a vehicle engine"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Main Animated Hero WebP + Directional Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={videos.heroVideo}
          alt="Oga Mechanic technician inspecting an engine"
          fill
          unoptimized
          className={`object-cover scale-[1.06] transition-opacity duration-700 ${
            isVideoLoaded ? "opacity-100" : "opacity-0"
          }`}
          priority
          onLoad={() => setIsVideoLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 pt-28 pb-20 lg:pt-32 lg:pb-24 relative z-10">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-bold text-red-400 tracking-[0.22em] uppercase mb-5"
          >
            Nigeria&apos;s Automotive Platform
          </motion.p>

          {/* Editorial Masked Heading */}
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03] text-white"
            >
              Never get <span className="text-[#D30309]">stranded</span> again.
            </motion.h1>
          </div>

          {/* Tight, Scannable Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed mb-9 max-w-xl"
          >
            Book verified mechanics with live tracking, shop genuine OEM spare parts and inspected cars, verify any VIN, or request 24/7 towing from one app.
          </motion.p>

          {/* Cohesive CTA Pair */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10"
          >
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="group cursor-pointer inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D30309] hover:bg-[#b50208] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-[0_10px_30px_rgba(211,3,9,0.3)] hover:shadow-[0_14px_36px_rgba(211,3,9,0.45)]"
            >
              <span>Download the App</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <Link
              href={routes.services}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all duration-200"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="w-4 h-4 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Quiet Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/75"
          >
            {trustHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Download Modal */}
      <ComingSoonModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </section>
  );
};

export default Hero1;