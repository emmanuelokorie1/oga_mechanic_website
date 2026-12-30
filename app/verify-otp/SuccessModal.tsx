"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { icons } from "@/constant";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const IOS_APP_URL = "https://testflight.apple.com/join/ZCDA9BN5";
const ANDROID_APP_URL =
  "https://play.google.com/store/apps/details?id=com.ogamechanic.app";

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center overflow-hidden"
          >
            {/* Success Icon */}
            <div className="mb-5 flex justify-center">
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-950 tracking-tight mb-2">
              Account Verified!
            </h2>

            <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">
              Your Oga Mechanic account is ready. Download the mobile app and{" "}
              <span className="font-semibold text-gray-900">
                log in with your email and password
              </span>{" "}
              to get started.
            </p>

            {/* Download Buttons */}
            <div className="space-y-3 mb-5">
              <a
                href={IOS_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-[#0B0F17] hover:bg-gray-900 text-white transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={icons.apple}
                    alt="Apple App Store"
                    width={22}
                    height={22}
                    className="w-5 h-5 invert"
                  />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider text-white/60">
                      Download for iPhone
                    </div>
                    <div className="text-sm font-semibold leading-tight">
                      iOS App (TestFlight)
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={ANDROID_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-950 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={icons.google}
                    alt="Google Play"
                    width={22}
                    height={22}
                    className="w-5 h-5"
                  />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider text-gray-500">
                      Download for Android
                    </div>
                    <div className="text-sm font-semibold leading-tight">
                      Google Play
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
            >
              Back to Home
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SuccessModal;
