"use client";

import Image from "next/image";
import { icons } from "@/constant";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading Oga Mechanic"
      className="min-h-screen flex flex-col items-center justify-center bg-white px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="flex flex-col items-center gap-6"
      >
        {/* Brand Lockup matching Navbar */}
        <div className="flex items-center gap-3">
          <Image
            src={icons.logo2}
            alt="Oga Mechanic"
            width={36}
            height={44}
            className="h-10 w-auto object-contain"
            priority
          />
          <span className="text-2xl font-bold tracking-tight text-gray-950">
            Oga<span className="text-[#D30309]">Mechanic</span>
          </span>
        </div>

        {/* Sleek Indeterminate Progress Track */}
        <div className="relative w-44 h-[3px] rounded-full bg-gray-100 overflow-hidden">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "220%" }}
            transition={{
              duration: 1.15,
              repeat: Infinity,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute inset-y-0 left-0 w-20 rounded-full bg-[#D30309]"
          />
        </div>
      </motion.div>
    </div>
  );
}
