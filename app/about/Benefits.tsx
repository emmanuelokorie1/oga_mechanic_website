"use client";

import React from "react";
import { motion } from "framer-motion";

const pillars = [
  {
    title: "Every Auto Service in One App",
    description:
      "Book verified mechanics, shop genuine OEM spare parts, browse inspected cars, run instant VIN checks, rent vehicles, or request 24/7 towing without switching apps.",
  },
  {
    title: "Vetted, Identity-Verified Network",
    description:
      "Every mechanic, auto parts merchant, and rental fleet partner completes identity verification before accepting jobs or publishing listings.",
  },
  {
    title: "Transparent Repairs From Start to Finish",
    description:
      "Track mechanic arrival live, confirm an on-site verification code before work starts, and approve any extra fault directly inside the app.",
  },
  {
    title: "Built for Car Owners & Auto Businesses",
    description:
      "Free for vehicle owners to browse, book, and post product requests, with dedicated tools for mechanics and verified merchants to grow.",
  },
];

const Benefits = () => {
  return (
    <section className="py-20 lg:py-24 bg-gray-50/70 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left Sticky Title */}
          <div className="w-full lg:w-[38%] lg:sticky lg:top-28">
            <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
              Why Oga Mechanic
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight leading-tight mb-4">
              What sets Oga Mechanic apart.
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              Practical verification and transparent workflows built specifically for Nigerian roads and workshops.
            </p>
          </div>

          {/* Right Editorial Hairline List (Zero generic boxes) */}
          <div className="w-full lg:w-[62%] divide-y divide-gray-200 border-t border-b border-gray-200">
            {pillars.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="py-7 flex flex-col sm:flex-row gap-3 sm:gap-8 items-start"
              >
                <span className="font-mono text-xs font-bold text-[#D30309] pt-1 shrink-0">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-gray-950 mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;