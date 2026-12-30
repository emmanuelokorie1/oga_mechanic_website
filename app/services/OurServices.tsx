"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { images } from "@/constant";
import ComingSoonModal from "@/components/ui/ComingSoonModal";

import cardOemParts from "@/assets/images/services/card-oem-parts.webp";
import cardVinCheck from "@/assets/images/services/card-vin-check.webp";
import cardRentals from "@/assets/images/services/card-rentals.webp";
import cardTowing from "@/assets/images/services/card-towing.webp";

type Service = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  image: string | StaticImageData;
};

const services: Service[] = [
  {
    slug: "find-mechanic",
    title: "Find a Verified Mechanic",
    description:
      "Book vetted roadside and workshop mechanics near you with real-time arrival tracking and transparent repair approvals.",
    highlights: [
      "Live GPS arrival tracking",
      "4-digit on-site arrival verification code",
      "In-app approval before any extra repair starts",
    ],
    image: images.mechanic,
  },
  {
    slug: "spare-parts",
    title: "Genuine OEM Spare Parts",
    description:
      "Shop original parts from identity-verified merchants, filter by vehicle model or budget, and chat directly before paying.",
    highlights: [
      "Verified auto parts storefronts",
      "Filter by car make, model, and price",
      "Direct buyer-to-seller messaging",
    ],
    image: cardOemParts,
  },
  {
    slug: "car-sales",
    title: "Inspected Cars & Product Requests",
    description:
      "Browse inspected vehicles or post what you need with your budget and reference photos so verified sellers send offers straight to you.",
    highlights: [
      "Post a request for any hard-to-find part or car",
      "Compare competing offers from verified merchants",
      "Follow trusted sellers for new inventory",
    ],
    image: images.merchant,
  },
  {
    slug: "vin-check",
    title: "Instant VIN History Checks",
    description:
      "Check any 17-character Vehicle Identification Number before you pay to uncover factory specs, open recalls, and repair history.",
    highlights: [
      "Full factory build specifications",
      "Open safety recall lookup",
      "Verified Oga Mechanic service records",
    ],
    image: cardVinCheck,
  },
  {
    slug: "vehicle-rentals",
    title: "Vehicle Rentals",
    description:
      "Rent clean, inspected sedans and SUVs for business trips, airport pickups, or weekend travel with clear upfront daily rates.",
    highlights: [
      "Self-drive and chauffeured options",
      "Transparent daily pricing",
      "Direct booking from verified fleet partners",
    ],
    image: cardRentals,
  },
  {
    slug: "towing",
    title: "24/7 Towing & Specialist Chat",
    description:
      "Stranded on the road? Dispatch a flatbed towing van fast or message an auto specialist directly inside the app.",
    highlights: [
      "24/7 emergency flatbed dispatch",
      "Direct chat with auto specialists",
      "Safe transport to your preferred workshop",
    ],
    image: cardTowing,
  },
];

const OurServices = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <section aria-labelledby="services-heading" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="services-heading" className="sr-only">
          Oga Mechanic Services
        </h2>

        <div className="divide-y divide-gray-100">
          {services.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.div
                key={service.slug}
                id={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`py-14 lg:py-20 first:pt-4 last:pb-4 flex flex-col ${
                  isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } items-center gap-10 lg:gap-16 scroll-mt-28`}
              >
                {/* Large Crisp Editorial Image */}
                <div className="w-full lg:w-1/2">
                  <div className="relative w-full h-[300px] sm:h-[380px] rounded-3xl overflow-hidden bg-gray-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Clean Direct Typography (No cards, no dark boxes) */}
                <div className="w-full lg:w-1/2 max-w-xl">
                  <h3 className="text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight leading-tight mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm sm:text-base text-gray-800"
                      >
                        <Check className="w-4 h-4 text-[#D30309] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setShowModal(true)}
                    className="group cursor-pointer inline-flex items-center gap-2 text-sm font-semibold text-gray-950 hover:text-[#D30309] transition-colors"
                  >
                    <span>Get started in the app</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ComingSoonModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </section>
  );
};

export default OurServices;