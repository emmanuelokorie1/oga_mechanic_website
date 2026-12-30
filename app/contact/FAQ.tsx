"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { email, phone, faqData } from "@/constant/data";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    if (window.location.hash === "#faq") {
      const el = document.getElementById("faq");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
    }
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full bg-white py-20 lg:py-28 scroll-mt-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-red-600 font-bold tracking-widest uppercase text-xs">
            Support & Help
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Frequently Asked <span className="text-red-600">Questions</span>
          </h2>
          <p className="text-gray-500 text-base lg:text-lg">
            Clear answers about mechanic bookings, spare parts, VIN checks, and seller accounts.
          </p>
        </div>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto divide-y divide-gray-100 border border-gray-200/80 rounded-2xl bg-white overflow-hidden">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`transition-colors duration-200 ${
                  isOpen ? "bg-gray-50/60" : "bg-white hover:bg-gray-50/40"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-base md:text-lg font-bold text-gray-900">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-red-50 text-red-600 rotate-180"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed text-sm md:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="max-w-3xl mx-auto mt-12">
          <div className="bg-[#0F172A] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white border border-white/10">
            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold mb-1.5">
                Still have questions?
              </h3>
              <p className="text-gray-400 text-sm md:text-base">
                Reach out to the Oga Mechanic support team directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-xl text-sm font-bold hover:bg-gray-100 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Support
              </a>
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/15 px-5 py-3 rounded-xl text-sm font-bold hover:bg-white/15 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
