"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Car, 
  Megaphone, 
  Wrench, 
  CarFront, 
  MessageCircle, 
  Cog, 
  ShieldCheck, 
  Truck 
} from "lucide-react";

/**
 * Feature Data
 * Mapping the 8 cards from the design.
 */
const features = [
  {
    title: "Find a Mechanic",
    description: "Book verified roadside and workshop mechanics with live tracking, arrival verification codes, and transparent repair approvals.",
    icon: Wrench,
  },
  {
    title: "Spare Parts Sales",
    description: "Shop genuine OEM spare parts from verified sellers, filter by price or vehicle model, and contact merchants directly.",
    icon: Cog,
  },
  {
    title: "Car Sales & Bidding",
    description: "Explore inspected vehicles from verified sellers, compare listings, and bid or connect directly in the app.",
    icon: CarFront,
  },
  {
    title: "Product Requests",
    description: "Need a specific part or car? Post a request with your budget and vehicle details, and receive matching offers from verified sellers.",
    icon: Megaphone,
  },
  {
    title: "VIN History Checks",
    description: "Run instant VIN verification to inspect factory specifications, recalls, and verified Oga Mechanic repair history.",
    icon: ShieldCheck,
  },
  {
    title: "Vehicle Rentals",
    description: "Rent self-drive or chauffeured vehicles with transparent daily pricing and direct booking inside the app.",
    icon: Car,
  },
  {
    title: "24/7 Towing Vans",
    description: "Stranded on the road? Request emergency towing and flatbed haulage to get your vehicle to safety fast.",
    icon: Truck,
  },
  {
    title: "Chat a Specialist",
    description: "Get direct guidance from auto specialists and Oga Mechanic support whenever you need technical advice.",
    icon: MessageCircle,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="md:py-20 pt-6 pb-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* 1. Title Block (Takes up the first slot in the grid) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h4 className="text-[#B70207] font-bold tracking-wider uppercase mb-3">
              Why Choose Us?
            </h4>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Exceptional <br /> Service in Every <br /> Mile, Every Time
            </h2>
          </motion.div>

          {/* 2. Feature Cards */}
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="bg-[#1A1A1A] rounded-2xl p-8 hover:bg-black transition-colors duration-300 group"
            >
              {/* Icon Circle */}
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center mb-6 group-hover:border-primary transition-colors">
                <feature.icon className="w-6 h-6 text-[#B70207]" />
              </div>

              {/* Text Content */}
              <h3 className="text-white text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;