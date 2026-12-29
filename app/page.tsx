import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Hero1 from "@/components/home/Hero1";
import TrustedBy from "@/components/home/TrustedBy";
import AboutUs from "@/components/home/AboutUs";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import UserType from "@/components/home/UserType";
import HowItWorks from "@/components/home/HowItWorks";
import TrustingUs from "@/components/home/TrustingUs";
import GetApp from "@/components/home/GetApp";
import ScanApp from "@/components/home/ScanApp";

export const metadata: Metadata = {
  title: "Oga Mechanic Global - Auto Repair, Car Marketplace & Vehicle Services in Nigeria",
  description:
    "Never get stranded again. Connect with verified mechanics, 24/7 emergency towing, genuine OEM spare parts, car sales, vehicle rentals, product requests, and VIN history checks in one app.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Oga Mechanic Global - Auto Repair, Car Marketplace & Vehicle Services in Nigeria",
    description:
      "Never get stranded again. Connect with verified mechanics, 24/7 emergency towing, genuine OEM spare parts, car sales, vehicle rentals, product requests, and VIN history checks in one app.",
    url: "https://www.ogamechanic.org",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 selection:bg-red-500/30 selection:text-red-900">
      <Hero1 />
      <TrustedBy />
      <AboutUs />
      <GetApp />
      <WhyChooseUs />
      <UserType />
      <HowItWorks />
      <TrustingUs />
      <ScanApp />
      <Footer />
    </main>
  );
}
