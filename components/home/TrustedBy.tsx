"use client";

import React, { useState } from "react";
import {
  SiToyota,
  SiHonda,
  SiMercedes,
  SiHyundai,
  SiKia,
  SiNissan,
  SiFord,
  SiBmw,
  SiVolkswagen,
  SiPeugeot,
  SiLandrover,
  SiAudi,
  SiMazda,
  SiMitsubishi,
} from "react-icons/si";
import type { IconType } from "react-icons";

const vehicleMakes: { name: string; Logo: IconType }[] = [
  { name: "Toyota", Logo: SiToyota },
  { name: "Honda", Logo: SiHonda },
  { name: "Mercedes-Benz", Logo: SiMercedes },
  { name: "Hyundai", Logo: SiHyundai },
  { name: "Kia", Logo: SiKia },
  { name: "Nissan", Logo: SiNissan },
  { name: "Ford", Logo: SiFord },
  { name: "BMW", Logo: SiBmw },
  { name: "Volkswagen", Logo: SiVolkswagen },
  { name: "Peugeot", Logo: SiPeugeot },
  { name: "Land Rover", Logo: SiLandrover },
  { name: "Audi", Logo: SiAudi },
  { name: "Mazda", Logo: SiMazda },
  { name: "Mitsubishi", Logo: SiMitsubishi },
];

const TrustedBy = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-10 bg-white border-b border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-7 text-center">
        <p className="text-gray-400 font-semibold text-xs tracking-[0.2em] uppercase">
          Repairs, OEM parts &amp; VIN checks for every major make
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <style>
          {`
            @keyframes marquee-makes {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
          `}
        </style>

        {/* Edge fades */}
        <div className="absolute top-0 left-0 w-20 md:w-44 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-20 md:w-44 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className="flex w-fit items-center cursor-default"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{
            animation: "marquee-makes 38s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {vehicleMakes.map(({ name, Logo }) => (
                <div
                  key={`${loopIndex}-${name}`}
                  title={name}
                  aria-label={name}
                  className="px-8 md:px-12 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all duration-200 hover:scale-110"
                >
                  <Logo className="w-9 h-9 md:w-11 md:h-11" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
