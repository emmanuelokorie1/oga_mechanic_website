import { StaticImageData } from "next/image";
import { images } from "@/constant";
import { routes } from "@/constant/routes";

import cardVinCheck from "@/assets/images/services/card-vin-check.webp";
import cardOemParts from "@/assets/images/services/card-oem-parts.webp";
import cardTowing from "@/assets/images/services/card-towing.webp";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  featured?: boolean;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  title: string;
  excerpt: string;
  highlights?: string[];
  image: StaticImageData;
  serviceCtaLabel: string;
  serviceCtaHref: string;
  sections: BlogSection[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "verify-used-car-nigeria-before-you-pay",
    featured: true,
    category: "Car Buying Guide",
    readTime: "4 min read",
    publishedAt: "December 2026",
    author: "Oga Mechanic Editorial",
    title: "How to Verify Any Used Car in Nigeria Before You Pay",
    excerpt:
      "Whether you are inspecting a foreign-used (Tokunbo) sedan or a locally used SUV, running a 17-character VIN history check reveals factory specs, open recalls, mileage records, and prior accident damage in minutes.",
    highlights: [
      "Match the dashboard VIN plate against the driver-side door jamb sticker and customs papers.",
      "Check for prior salvage titles, flood damage, and airbag deployments before negotiating.",
      "Pair every VIN report with a physical pre-purchase inspection from a verified mechanic.",
    ],
    image: cardVinCheck,
    serviceCtaLabel: "Run a VIN Check on Oga Mechanic",
    serviceCtaHref: `${routes.services}#vin-check`,
    sections: [
      {
        heading: "1. Locate and match the 17-character VIN",
        paragraphs: [
          "Every modern vehicle carries a unique 17-character Vehicle Identification Number. Look through the lower driver-side corner of the windshield, then open the driver door and compare that number against the metal plate or sticker on the door jamb.",
          "If the characters do not match, or if the plate looks scratched, glued, or newly riveted, walk away immediately. Also verify that the exact same 17 characters appear on the customs clearance papers and vehicle registration documents.",
        ],
      },
      {
        heading: "2. Check for hidden accident, flood, and mileage history",
        paragraphs: [
          "Fresh paint and clean leather seats can hide a car that was written off overseas. A proper VIN lookup pulls factory build specifications, open manufacturer safety recalls, and recorded title or service events.",
        ],
        bullets: [
          "Confirm the factory trim, engine size, and model year match what the seller advertised.",
          "Look out for salvage titles, flood history, or deployed airbags.",
          "Compare recorded mileage entries against the current odometer reading.",
        ],
      },
      {
        heading: "3. Never skip a physical mechanic inspection",
        paragraphs: [
          "A clean VIN report is only half the picture. Locally used vehicles can still have worn suspension bushings, transmission slips, or overheating problems that never hit an insurance database.",
          "Book a verified Oga Mechanic technician to plug in an OBD-II diagnostic scanner, check compression and fluid leaks, and take the car for a short road test before you transfer a single naira.",
        ],
      },
    ],
  },
  {
    slug: "early-warning-signs-car-needs-mechanic",
    category: "Maintenance",
    readTime: "5 min read",
    publishedAt: "December 2026",
    author: "Oga Mechanic Editorial",
    title: "6 Early Warning Signs Your Car Needs a Mechanic Before a Breakdown",
    excerpt:
      "Squealing brake pads, intermittent check-engine lights, coolant loss, and vibration under braking almost always cost far less to fix early than after a highway stall.",
    image: images.mechanic,
    serviceCtaLabel: "Book a verified mechanic",
    serviceCtaHref: `${routes.services}#find-mechanic`,
    sections: [
      {
        heading: "Why small noises turn into expensive repairs",
        paragraphs: [
          "Most roadside breakdowns do not happen out of nowhere. Your car usually gives quiet warnings days or weeks earlier, and catching them early protects both your engine and your wallet.",
        ],
      },
      {
        heading: "The 6 signs you should never ignore",
        paragraphs: [
          "Schedule a quick diagnostic check as soon as you notice any of these symptoms during your daily commute:",
        ],
        bullets: [
          "High-pitched squealing or grinding when you press the brake pedal.",
          "A check-engine light that stays on or flashes under acceleration.",
          "Temperature gauge climbing above normal in slow Lagos or Abuja traffic.",
          "Steering wheel vibration at highway speeds or while braking.",
          "Fresh dark oil, reddish transmission fluid, or green/pink coolant spots under your parking space.",
          "Slow cranking in the morning or dimming headlights at idle.",
        ],
      },
      {
        heading: "Get inspected without leaving home or the office",
        paragraphs: [
          "You do not need to waste half a workday waiting at a roadside garage. On Oga Mechanic, you can pin your vehicle location, get matched with a verified specialist, track their arrival live, and approve any repair cost inside the app before work starts.",
        ],
      },
    ],
  },
  {
    slug: "spotting-fake-spare-parts-sourcing-genuine-oem",
    category: "Spare Parts",
    readTime: "4 min read",
    publishedAt: "December 2026",
    author: "Oga Mechanic Editorial",
    title: "Spotting Fake Spare Parts & Sourcing Genuine OEM Components",
    excerpt:
      "Compare embossed part numbers against your VIN, inspect packaging seals, and use Product Requests on Oga Mechanic to receive direct offers from vetted merchants.",
    image: cardOemParts,
    serviceCtaLabel: "Browse genuine OEM parts",
    serviceCtaHref: `${routes.services}#spare-parts`,
    sections: [
      {
        heading: "The real cost of counterfeit car parts",
        paragraphs: [
          "Counterfeit brake pads, oil filters, and spark plugs look nearly identical to original parts on the shelf, yet they wear out in weeks and can damage expensive engine or braking components.",
        ],
      },
      {
        heading: "How to spot original OEM parts before installing them",
        paragraphs: [
          "Take two minutes to inspect any new component before your mechanic opens the seal:",
        ],
        bullets: [
          "Verify the exact OEM part number against your vehicle's 17-character VIN.",
          "Check print quality on the box, hologram seals, and clean metal stamping on the part itself.",
          "Compare weight and finish. Fake brake rotors, alternators, and bushings often feel lighter with rough casting edges.",
          "Be cautious of prices that sit far below normal market range for original manufacturer parts.",
        ],
      },
      {
        heading: "Let verified merchants compete for your request",
        paragraphs: [
          "If you cannot find a specific part in the Shop, post a Product Request inside Oga Mechanic with your car details, a reference photo, and your target budget. Identity-verified merchants who have the exact item in stock will send matching offers straight to your phone.",
        ],
      },
    ],
  },
  {
    slug: "nighttime-highway-breakdown-checklist-nigeria",
    category: "Roadside Safety",
    readTime: "3 min read",
    publishedAt: "December 2026",
    author: "Oga Mechanic Editorial",
    title: "Nighttime Highway Breakdown Checklist for Nigerian Drivers",
    excerpt:
      "Pull completely onto the shoulder, switch on hazard lights, stay inside with doors locked if unsure of the area, and dispatch a verified 24/7 tow truck to your GPS pin.",
    image: cardTowing,
    serviceCtaLabel: "View 24/7 towing recovery",
    serviceCtaHref: `${routes.services}#towing`,
    sections: [
      {
        heading: "Step 1: Get off the active lane immediately",
        paragraphs: [
          "The moment you lose power or suffer a blowout at night, turn on your hazard lights right away and steer smoothly onto the widest, flattest part of the shoulder. Avoid stopping just past a blind curve or at the bottom of a bridge incline.",
        ],
      },
      {
        heading: "Step 2: Stay visible and protect yourself first",
        paragraphs: [
          "Your personal safety always comes before diagnosing the engine on a dark expressway. Follow these quick rules while waiting for help:",
        ],
        bullets: [
          "Keep doors locked and windows up if you are in an unfamiliar or unlit stretch.",
          "If it is safe to step out on the passenger side, place a reflective warning triangle 30 to 50 meters behind your car.",
          "Avoid accepting unsolicited help from unverified roadside strangers late at night.",
          "Share your live location with a family member or trusted contact.",
        ],
      },
      {
        heading: "Step 3: Dispatch a verified tow truck to your exact GPS pin",
        paragraphs: [
          "Open Oga Mechanic, tap Towing from the Home screen, and confirm your live GPS pin. You can track the verified recovery truck on the map and confirm their arrival code on-site before loading your vehicle.",
        ],
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
