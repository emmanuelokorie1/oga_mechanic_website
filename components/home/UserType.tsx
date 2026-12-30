"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/constant";
import { routes } from "@/constant/routes";
import { Users, Car, Wrench, Store, CheckCircle2, ArrowUpRight } from "lucide-react";

const roles = [
  {
    id: "owners",
    label: "Vehicle Owners",
    tag: "FOR CAR OWNERS",
    headline: "Everything your car needs, verified in one place.",
    summary:
      "Whether you need an urgent roadside mechanic, a hard-to-find OEM spare part, or a pre-purchase VIN check, Oga Mechanic keeps you covered.",
    items: [
      "Book verified mechanics with live GPS arrival tracking",
      "Buy genuine OEM spare parts and inspected vehicles",
      "Post product requests and compare offers from verified sellers",
      "Run instant VIN history checks and service lookups",
      "Rent self-drive or chauffeured cars, or request 24/7 towing",
    ],
    cta: "Get the App Free",
    href: routes.signup,
    image: images.user,
    icon: Users,
  },
  {
    id: "mechanics",
    label: "Mechanics",
    tag: "FOR VERIFIED PROS",
    headline: "Grow your workshop with steady, verified repair jobs.",
    summary:
      "Receive nearby roadside and workshop repair requests directly on your phone with transparent approvals and reliable payouts.",
    items: [
      "Get matched with nearby vehicle owners needing your specialty",
      "Use arrival verification codes for safe, trusted handoffs",
      "Request in-app customer approval for any extra faults found",
      "Track completed jobs, ratings, and earnings in one dashboard",
    ],
    cta: "Join as a Mechanic",
    href: routes.signup,
    image: images.mechanic,
    icon: Wrench,
  },
  {
    id: "merchants",
    label: "Auto Merchants",
    tag: "SPARE PARTS & CARS",
    headline: "Reach ready-to-buy vehicle owners across Nigeria.",
    summary:
      "Publish your spare parts or inspected vehicles and respond directly to live buyer product requests from your seller dashboard.",
    items: [
      "List genuine OEM spare parts and inspected cars for sale",
      "Reply to live buyer product requests with matching stock",
      "Build a verified storefront with reviews and followers",
      "Chat directly with serious buyers inside the app",
    ],
    cta: "Start Selling",
    href: routes.signup,
    image: images.merchant,
    icon: Store,
  },
  {
    id: "rentals",
    label: "Rental Partners",
    tag: "FLEET & RENTALS",
    headline: "Turn your fleet into steady, verified rental bookings.",
    summary:
      "List self-drive, chauffeured, or towing vehicles with clear daily pricing and manage inquiries directly from your phone.",
    items: [
      "List self-drive, chauffeured, and towing fleet vehicles",
      "Control availability and daily pricing from one dashboard",
      "Connect directly with verified renters and corporate clients",
      "Grow visibility across Lagos, Abuja, and major cities",
    ],
    cta: "List Your Fleet",
    href: routes.signup,
    image: images.driver,
    icon: Car,
  },
];

const UserType = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRole = roles[activeIndex];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Header with Masked Reveal */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
            Who It&apos;s For
          </p>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl md:text-5xl font-bold text-gray-950 tracking-tight mb-4"
            >
              Built for every role on the road
            </motion.h2>
          </div>
          <p className="text-gray-500 text-base md:text-lg leading-relaxed">
            Switch roles to see how Oga Mechanic works for car owners, mechanics, auto merchants, and rental partners.
          </p>
        </div>

        {/* Interactive Segmented Role Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-gray-100 rounded-2xl border border-gray-200/70">
            {roles.map((role, index) => {
              const Icon = role.icon;
              const isActive = index === activeIndex;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-gray-600 hover:text-gray-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-role-tab"
                      className="absolute inset-0 bg-[#0F172A] rounded-xl shadow-sm"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10 shrink-0" />
                  <span className="relative z-10 whitespace-nowrap">
                    {role.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Role Showcase Card */}
        <div className="rounded-3xl border border-gray-200/80 bg-gray-50/70 overflow-hidden shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="flex flex-col lg:flex-row min-h-[480px]"
            >
              {/* Left: Role Details */}
              <div className="w-full lg:w-7/12 p-8 sm:p-10 lg:p-14 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#D30309] mb-4">
                    {activeRole.tag}
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-950 tracking-tight leading-tight mb-4">
                    {activeRole.headline}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-xl">
                    {activeRole.summary}
                  </p>

                  <ul className="space-y-3.5 mb-10">
                    {activeRole.items.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.04 }}
                        className="flex items-start gap-3 text-gray-700 text-sm sm:text-base"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#D30309] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    href={activeRole.href}
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#D30309] text-white text-sm font-semibold transition-colors duration-200"
                  >
                    <span>{activeRole.cta}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right: Full-Bleed Visual */}
              <div className="w-full lg:w-5/12 relative min-h-[320px] lg:min-h-[480px] overflow-hidden bg-gray-900">
                <motion.div
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeRole.image}
                    alt={activeRole.label}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default UserType;