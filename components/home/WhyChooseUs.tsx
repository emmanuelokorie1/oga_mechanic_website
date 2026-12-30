"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wrench,
  Cog,
  CarFront,
  ShieldCheck,
  Car,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import { images } from "@/constant";
import { routes } from "@/constant/routes";

import cardOemParts from "@/assets/images/services/card-oem-parts.webp";
import cardVinCheck from "@/assets/images/services/card-vin-check.webp";
import cardRentals from "@/assets/images/services/card-rentals.webp";
import cardTowing from "@/assets/images/services/card-towing.webp";

const visualServices = [
  {
    title: "Find a Mechanic",
    caption: "Live arrival tracking & on-site safety codes.",
    image: images.mechanic,
    icon: Wrench,
  },
  {
    title: "Genuine OEM Parts",
    caption: "Verified spare parts merchants, zero fakes.",
    image: cardOemParts,
    icon: Cog,
  },
  {
    title: "Inspected Car Sales",
    caption: "Compare verified listings or post a request.",
    image: images.car,
    icon: CarFront,
  },
  {
    title: "VIN History Checks",
    caption: "Factory specs, recalls & repair records fast.",
    image: cardVinCheck,
    icon: ShieldCheck,
  },
  {
    title: "Vehicle Rentals",
    caption: "Self-drive & chauffeured cars with clear rates.",
    image: cardRentals,
    icon: Car,
  },
  {
    title: "24/7 Towing & Support",
    caption: "Fast flatbed recovery & specialist chat.",
    image: cardTowing,
    icon: Truck,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 lg:py-28 bg-gray-50/70 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Compact Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[#D30309] font-bold tracking-[0.18em] uppercase text-xs mb-3">
              What You Can Do
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-tight">
              Every auto service, built to show up fast.
            </h2>
          </div>

          <Link
            href={routes.services}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 hover:text-[#D30309] transition-colors"
          >
            <span>View all services</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* 6 Visual Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visualServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <Link
                  href={routes.services}
                  className="group relative block h-[300px] sm:h-[320px] rounded-2xl overflow-hidden bg-gray-900 shadow-sm hover:shadow-xl transition-shadow duration-300"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Clean Editorial Bottom Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                  {/* Top Icon Badge */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center group-hover:bg-[#D30309] group-hover:border-[#D30309] transition-colors duration-200">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Direct 1-Line Caption */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-white/70 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
                    </div>
                    <p className="text-sm text-white/80 leading-snug">
                      {service.caption}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;