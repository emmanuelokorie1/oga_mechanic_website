"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Check,
  CheckCircle2,
  MapPin,
  Search,
  Sparkles,
  Store,
  Wrench,
} from "lucide-react";

const vinChecks = [
  { label: "Factory Specs", status: "Toyota Camry 2019" },
  { label: "Recall Check", status: "0 Open Recalls" },
  { label: "Service Record", status: "Verified Clean" },
];

const merchantOffers = [
  {
    store: "Ladipo OEM Hub",
    city: "Lagos",
    item: "Original Front Brake Pads",
    price: "₦34,500",
    badge: "In Stock",
  },
  {
    store: "Abuja Auto Direct",
    city: "Abuja",
    item: "OEM Ceramic Brake Set",
    price: "₦36,000",
    badge: "Verified Seller",
  },
  {
    store: "Island Genuine Parts",
    city: "Lekki",
    item: "Factory Sealed Pair",
    price: "₦35,200",
    badge: "Fast Delivery",
  },
];

const TrustingUs = () => {
  const [faultApproved, setFaultApproved] = useState(false);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Minimal Editorial Header */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
            Built-In Protection
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.1]">
            Trust you can actually see on screen.
          </h2>
        </div>

        {/* Asymmetric Bento Grid (Row 1: 58% / 42%, Row 2: 42% / 58%) */}
        <div className="space-y-5">
          {/* ROW 1 */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Tile 1: Live Arrival Verification Code UI */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="w-full lg:w-[58%] rounded-3xl bg-gray-50 border border-gray-200/80 p-7 sm:p-8 flex flex-col justify-between overflow-hidden group"
            >
              <div className="mb-7">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-950 tracking-tight">
                  Arrival code before work starts.
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Confirm your verified mechanic on-site with a 4-digit handoff PIN.
                </p>
              </div>

              {/* Interactive Mini App Card */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_12px_35px_rgba(15,23,42,0.06)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0F172A] text-white flex items-center justify-center font-bold text-sm">
                      TB
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-gray-950">
                          Tunde Bakare
                        </span>
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#D30309]" />
                        Arriving in 4 mins · Ikeja, Lagos
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    En Route
                  </span>
                </div>

                {/* 4-Digit Code Display */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                      Your Arrival Code
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Share only when the mechanic arrives
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {["4", "8", "2", "9"].map((digit, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ y: -3 }}
                        className="w-11 h-12 rounded-xl bg-gray-950 text-white font-bold text-lg flex items-center justify-center shadow-sm"
                      >
                        {digit}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tile 2: Instant VIN Verification Mini-UI */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="w-full lg:w-[42%] rounded-3xl bg-[#0B0F17] text-white p-7 sm:p-8 flex flex-col justify-between overflow-hidden"
            >
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Verify any car in seconds.
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  Instant 17-character VIN specs, recalls &amp; repair logs.
                </p>
              </div>

              {/* Mini VIN Input + Live Checks */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 font-mono text-xs text-white/90">
                  <Search className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="tracking-wider">4T1BF1FK5KU849210</span>
                </div>

                <div className="space-y-2">
                  {vinChecks.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.15 + idx * 0.08 }}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10"
                    >
                      <span className="text-xs text-gray-400">{item.label}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {item.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ROW 2 */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Tile 3: Interactive Extra Fault Approval Mini-UI */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="w-full lg:w-[42%] rounded-3xl bg-gray-50 border border-gray-200/80 p-7 sm:p-8 flex flex-col justify-between overflow-hidden"
            >
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-950 tracking-tight">
                  Zero surprise repair bills.
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Approve or decline any extra fault right inside the app.
                </p>
              </div>

              {/* Clickable Interactive Approval Card */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_12px_35px_rgba(15,23,42,0.06)] p-5">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-red-50 text-[#D30309] flex items-center justify-center shrink-0">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Extra Fault Found
                      </p>
                      <p className="text-sm font-bold text-gray-950">
                        Worn Front Brake Pads
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-950">
                    ₦28,000
                  </span>
                </div>

                {faultApproved ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4" />
                      Approved by vehicle owner
                    </span>
                    <button
                      type="button"
                      onClick={() => setFaultApproved(false)}
                      className="text-emerald-700/70 hover:text-emerald-900 underline cursor-pointer"
                    >
                      Reset
                    </button>
                  </motion.div>
                ) : (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setFaultApproved(true)}
                      className="flex-1 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#D30309] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Approve Work
                    </button>
                    <button
                      type="button"
                      onClick={() => setFaultApproved(false)}
                      className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Tile 4: Live Product Request Offers Stack */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="w-full lg:w-[58%] rounded-3xl bg-gray-50 border border-gray-200/80 p-7 sm:p-8 flex flex-col justify-between overflow-hidden"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-950 tracking-tight">
                    Post a part. Watch sellers compete.
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Verified merchants reply directly to your product request with live offers.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D30309] bg-red-50 px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />3 Live Offers
                </span>
              </div>

              {/* Stacked Merchant Offer Cards */}
              <div className="space-y-2.5">
                {merchantOffers.map((offer, idx) => (
                  <motion.div
                    key={offer.store}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-between gap-4 bg-white rounded-2xl border border-gray-200/80 px-4 py-3.5 shadow-[0_4px_16px_rgba(15,23,42,0.03)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center shrink-0">
                        <Store className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-950 truncate">
                            {offer.store}
                          </span>
                          <span className="hidden sm:inline-block text-[11px] font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                            {offer.city}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">
                          {offer.item}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-gray-950">
                        {offer.price}
                      </p>
                      <p className="text-[11px] font-semibold text-emerald-600">
                        {idx === 0 ? "Best Match" : offer.badge}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustingUs;