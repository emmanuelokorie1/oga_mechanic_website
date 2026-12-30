"use client";

import React, { useState, useRef, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";

import screenHome from "@/assets/images/screens/screen-home.webp";
import screenFindMechanic from "@/assets/images/screens/screen-find-mechanic.webp";
import screenRequestProduct from "@/assets/images/screens/screen-request-product.webp";
import screenOrderTracking from "@/assets/images/screens/screen-order-tracking.webp";

interface StepItem {
  number: string;
  label: string;
  title: string;
  description: string;
  badge: string;
  screen: StaticImageData;
  screenAlt: string;
}

const steps: StepItem[] = [
  {
    number: "01",
    label: "ALL-IN-ONE HOME",
    title: "Access every auto service from one hub",
    description:
      "Sign up in seconds with email or Google Sign-In. Immediately book verified mechanics, shop genuine OEM spare parts and inspected cars, run VIN checks, or request 24/7 towing.",
    badge: "iOS & Android",
    screen: screenHome,
    screenAlt: "Oga Mechanic Home screen",
  },
  {
    number: "02",
    label: "FIND A MECHANIC",
    title: "Describe your issue and pin your location",
    description:
      "Select your service category, drop your exact location pin, and add quick vehicle details. Nearby verified roadside and workshop mechanics receive your request immediately.",
    badge: "Live Dispatch",
    screen: screenFindMechanic,
    screenAlt: "Oga Mechanic Find a Mechanic screen",
  },
  {
    number: "03",
    label: "PRODUCT REQUESTS",
    title: "Can't find a part? Let verified sellers bid",
    description:
      "Need a specific bumper, headlamp, or inspected car? Post what you're looking for with reference photos and your budget, and verified auto merchants send matching offers straight to you.",
    badge: "Direct Offers",
    screen: screenRequestProduct,
    screenAlt: "Oga Mechanic Product Requests screen",
  },
  {
    number: "04",
    label: "LIVE REPAIR TRACKING",
    title: "Track every stage safely with arrival codes",
    description:
      "Follow your mechanic's live arrival and repair progress step by step. Confirm an arrival verification code on-site, approve any extra faults in-app, and pay with complete transparency.",
    badge: "Verified Safety",
    screen: screenOrderTracking,
    screenAlt: "Oga Mechanic Live Order Tracking screen",
  },
];

const StepCard = ({
  step,
  index,
  isActive,
  onActivate,
}: {
  step: StepItem;
  index: number;
  isActive: boolean;
  onActivate: (i: number) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  useEffect(() => {
    if (inView) {
      onActivate(index);
    }
  }, [inView, index, onActivate]);

  return (
    <div
      ref={ref}
      onClick={() => onActivate(index)}
      className={`relative cursor-pointer rounded-2xl p-6 sm:p-7 transition-all duration-300 border ${
        isActive
          ? "bg-white border-gray-200 shadow-[0_16px_44px_rgba(15,23,42,0.08)]"
          : "bg-white/50 border-gray-200/60 hover:bg-white/80 hover:border-gray-200 opacity-75 hover:opacity-100"
      }`}
    >
      {/* Active Left Accent Rail */}
      {isActive && (
        <motion.span
          layoutId="how-it-works-rail"
          className="absolute left-0 top-5 bottom-5 w-1 rounded-r-full bg-[#D30309]"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}

      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-colors duration-300 ${
              isActive
                ? "bg-[#D30309] text-white"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {step.number}
          </span>
          <span
            className={`text-xs font-bold tracking-[0.16em] uppercase transition-colors duration-300 ${
              isActive ? "text-[#D30309]" : "text-gray-400"
            }`}
          >
            {step.label}
          </span>
        </div>

        <span
          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition-colors duration-300 ${
            isActive
              ? "bg-red-50 text-[#D30309]"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {step.badge}
        </span>
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-gray-950 tracking-tight leading-snug mb-2.5">
        {step.title}
      </h3>
      <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
        {step.description}
      </p>
    </div>
  );
};

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const current = steps[activeStep];

  return (
    <section className="py-20 lg:py-28 bg-gray-50/80 border-y border-gray-100 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6">
        {/* Clean Centered Editorial Header (No duplicate CTA under navbar) */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
            How It Works
          </p>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-tight"
            >
              See how Oga Mechanic works inside the app
            </motion.h2>
          </div>
          <p className="text-gray-500 text-base sm:text-lg mt-4 leading-relaxed">
            Scroll through or click any step to preview the real mobile experience.
          </p>
        </div>

        {/* Sticky Split Showcase (Phone first on mobile, right-pinned on desktop) */}
        <div className="flex flex-col-reverse lg:flex-row gap-10 lg:gap-14 items-start">
          {/* Left: Scroll-Synced Step Cards */}
          <div className="w-full lg:w-[48%] space-y-5 lg:space-y-6 lg:pb-12">
            {steps.map((step, index) => (
              <StepCard
                key={step.number}
                step={step}
                index={index}
                isActive={activeStep === index}
                onActivate={setActiveStep}
              />
            ))}
          </div>

          {/* Right: Pinned Dark Architectural Stage + Larger Responsive iPhone */}
          <div className="w-full lg:w-[52%] lg:sticky lg:top-20">
            <div
              className="relative w-full rounded-[32px] bg-[#0B0F17] p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center overflow-hidden shadow-[0_24px_70px_rgba(15,23,42,0.18)] border border-gray-800/80"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            >
              {/* Top Stage Label Bar */}
              <div className="w-full flex items-center justify-between mb-6 text-xs">
                <span className="font-semibold tracking-[0.14em] uppercase text-white/50">
                  Step {current.number} / 04
                </span>
                <span className="font-medium text-white/80 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  {current.label}
                </span>
              </div>

              {/* Larger Responsive Phone Frame (fits laptops + big screens cleanly) */}
              <div className="relative w-[265px] sm:w-[310px] lg:w-[325px] xl:w-[345px] rounded-[44px] bg-[#161B26] p-2.5 shadow-[0_30px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/15">
                <div className="relative w-full h-[470px] sm:h-[550px] lg:h-[575px] xl:h-[610px] rounded-[35px] overflow-hidden bg-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.number}
                      initial={{ opacity: 0, y: 16, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.985 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={current.screen}
                        alt={current.screenAlt}
                        fill
                        sizes="(max-width: 640px) 265px, (max-width: 1280px) 325px, 345px"
                        className="object-cover object-top"
                        priority={activeStep === 0}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Step Switcher Dots on Dark Stage */}
              <div className="flex items-center gap-2 mt-6">
                {steps.map((s, i) => (
                  <button
                    key={s.number}
                    type="button"
                    aria-label={`View step ${s.number}: ${s.label}`}
                    onClick={() => setActiveStep(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeStep === i
                        ? "w-8 bg-[#D30309]"
                        : "w-2 bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;