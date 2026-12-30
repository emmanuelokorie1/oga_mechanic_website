"use client";

import React from "react";
import { images } from "@/constant";
import Footer from "@/components/layout/Footer";
import WhyUs from "./WhyUs";
import OurServices from "./OurServices";
import ScanApp from "@/components/home/ScanApp";
import PageHero from "@/components/shared/PageHero";

const ServicesContent = () => {
  return (
    <main className="w-full bg-white">
      <PageHero
        image={images.car}
        title="Our Services"
        alt="Oga Mechanic automotive services in Nigeria"
      />
      <OurServices />
      <WhyUs />
      <ScanApp />
      <Footer />
    </main>
  );
};

export default ServicesContent;
