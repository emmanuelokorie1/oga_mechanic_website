"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";

interface PageHeroProps {
  image: string | StaticImageData;
  title: string;
  subtitle?: string;
  alt?: string;
  className?: string;
}

const PageHero = ({ image, title, subtitle, alt, className = "" }: PageHeroProps) => {
  return (
    <section className={`relative h-[360px] lg:h-[480px] bg-[#0B0F17] w-full flex items-end overflow-hidden ${className}`}>
      <Image
        src={image}
        alt={alt || title}
        fill
        className="object-cover object-[center_20%]"
        priority
      />
      {/* Balanced directional scrim so photo stays crisp while text + navbar pop */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
      <div className="max-w-7xl mx-auto w-full px-6 pb-12 lg:pb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base md:text-lg text-white/80 mt-3 leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
