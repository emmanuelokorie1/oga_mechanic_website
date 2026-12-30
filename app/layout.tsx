import type { Metadata, Viewport } from "next";
import { Fira_Sans, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Providers from "./providers";
import { Toaster } from "react-hot-toast";
import SmoothScroller from "@/components/layout/SmoothScroller";
import BackToTop from "@/components/ui/BackToTop";
import JsonLd from "@/components/seo/JsonLd";

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-fira-sans",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const SITE_URL = "https://www.ogamechanic.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Oga Mechanic Global - Auto Repair, Car Marketplace & Vehicle Services in Nigeria",
    template: "%s | Oga Mechanic Global",
  },
  description:
    "Nigeria's complete automotive platform. Find verified mechanics, 24/7 towing, buy & sell cars and genuine OEM spare parts, post product requests, check VIN history, and rent vehicles in one app.",
  keywords: [
    "Oga Mechanic",
    "Oga Mechanic Global",
    "mechanic in Nigeria",
    "mechanic in Abuja",
    "mechanic in Lagos",
    "auto repair Abuja",
    "verified mechanic near me",
    "24/7 car towing Nigeria",
    "emergency roadside assistance Abuja",
    "buy and sell cars Nigeria",
    "genuine OEM spare parts Nigeria",
    "car rental Abuja",
    "VIN check Nigeria",
    "fleet maintenance Nigeria",
    "vehicle maintenance Nigeria",
  ],
  authors: [{ name: "Oga Mechanic Global", url: SITE_URL }],
  creator: "Oga Mechanic Global",
  publisher: "Oga Mechanic Global",
  applicationName: "Oga Mechanic Global",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Oga Mechanic Global - Auto Repair, Car Marketplace & Vehicle Services in Nigeria",
    description:
      "Find verified mechanics, 24/7 emergency towing, buy & sell cars and genuine spare parts, post product requests, check VIN history, and rent vehicles in one app.",
    url: SITE_URL,
    siteName: "Oga Mechanic Global",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oga Mechanic Global - Auto Repair, Car Marketplace & Vehicle Services in Nigeria",
    description:
      "Find verified mechanics, 24/7 emergency towing, buy & sell cars and spare parts, check VIN history, and rent vehicles in one app.",
    site: "@ogamechanicglobal",
    creator: "@ogamechanicglobal",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "automotive",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D10000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <body
        className={`${firaSans.variable} ${geist.variable} antialiased font-sans`}
      >
        <JsonLd />
        <Providers>
          <SmoothScroller>
            <Header />
            {children}
            {/* <TawkTo /> */}
            {/* <ChatWidget /> */}
            <Toaster position="top-center" reverseOrder={false} />
            <BackToTop />
          </SmoothScroller>
        </Providers>
      </body>
    </html>
  );
}
