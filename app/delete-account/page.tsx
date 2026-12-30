import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import { images } from "@/constant";
import Footer from "@/components/layout/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description:
    "Learn how to permanently delete your Oga Mechanic account and associated personal data.",
  alternates: {
    canonical: "/delete-account",
  },
  openGraph: {
    title: "Delete Your Account | Oga Mechanic Global",
    description:
      "Instructions to permanently delete your Oga Mechanic mobile app account and personal data.",
    url: "https://www.ogamechanic.org/delete-account",
  },
};

const DeleteAccountPage = () => {
  return (
    <main className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Delete Account", path: "/delete-account" },
        ]}
      />
      <PageHero image={images.abouthero} title="Delete Your Account" />

      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-50 rounded-full blur-[120px] opacity-50" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gray-50 rounded-full blur-[120px] opacity-50" />
        </div>

        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-red-600 mb-3">
              Oga Mechanic Global Concept Nigeria Limited
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How to Delete Your Oga Mechanic Account
            </h2>
            <p className="text-gray-600 leading-relaxed">
              You have full control over your account and personal data on the Oga Mechanic
              mobile app (iOS and Android). You can permanently delete your account directly
              inside the app or by contacting our support team.
            </p>
          </div>

          <div className="space-y-8 mb-12">
            <div className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Option 1: Delete Directly in the App (Immediate)
              </h3>
              <ol className="space-y-3 text-gray-600 list-decimal pl-5">
                <li>Open the <strong>Oga Mechanic</strong> app and sign in to your account.</li>
                <li>Tap the <strong>Profile</strong> tab at the bottom right.</li>
                <li>Scroll to the bottom and tap <strong>Delete Account</strong>.</li>
                <li>Follow the on-screen confirmation prompt to permanently delete your account.</li>
              </ol>
            </div>

            <div className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Option 2: Request Deletion via Email
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you can no longer access the app, email our support team from the email
                address registered to your Oga Mechanic account:
              </p>
              <div className="bg-white p-4 rounded-xl border border-gray-200 space-y-2 text-sm">
                <p className="text-gray-700">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:admin@ogamechanic.org?subject=Account%20Deletion%20Request"
                    className="text-red-600 font-semibold hover:underline"
                  >
                    admin@ogamechanic.org
                  </a>
                </p>
                <p className="text-gray-700">
                  <strong>Subject:</strong> Account Deletion Request
                </p>
                <p className="text-gray-700">
                  <strong>Include:</strong> Your full name, registered email address, and phone number.
                </p>
              </div>
              <p className="text-gray-500 text-sm mt-4">
                We verify ownership and process email deletion requests within 7 business days.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              What Data Is Deleted vs. Retained
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div className="w-2 h-2 rounded-full bg-red-600 mt-2.5 shrink-0" />
                <div>
                  <strong className="text-gray-900 block mb-1">Permanently Deleted Data</strong>
                  <span className="text-gray-600 text-sm">
                    Your account profile (name, email, phone number, profile photo), saved vehicles,
                    favorite listings, product requests, active push notification tokens, and
                    in-app chat sessions are permanently deleted or anonymized.
                  </span>
                </div>
              </li>
              <li className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div className="w-2 h-2 rounded-full bg-gray-400 mt-2.5 shrink-0" />
                <div>
                  <strong className="text-gray-900 block mb-1">Data Retained for Legal Compliance</strong>
                  <span className="text-gray-600 text-sm">
                    Completed financial invoices, payment records, and fraud-prevention audit logs
                    may be retained for the minimum period required by applicable tax and financial
                    regulations before permanent removal.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200 text-sm">
            <Link href="/privacy" className="text-red-600 font-semibold hover:underline">
              Read our Privacy Policy
            </Link>
            <span className="text-gray-300">|</span>
            <Link href="/contact" className="text-red-600 font-semibold hover:underline">
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default DeleteAccountPage;
