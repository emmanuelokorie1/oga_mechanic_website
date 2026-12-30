"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  ArrowUpRight,
  ChevronDown,
  Wrench,
  ShoppingBag,
  MessageSquarePlus,
  ShieldCheck,
  Car,
  Truck,
  Building2,
  Star,
  HelpCircle,
  Headphones,
  UserX,
  BookOpen,
  LifeBuoy,
  Briefcase,
  CreditCard,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { icons } from "@/constant";
import { routes } from "@/constant/routes";

type DropdownItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

type NavItem = {
  name: string;
  href: string;
  columns?: 1 | 2;
  dropdown?: DropdownItem[];
  footerCta?: { label: string; href: string };
};

const navItems: NavItem[] = [
  { name: "Home", href: routes.home },
  {
    name: "Services",
    href: routes.services,
    columns: 2,
    dropdown: [
      {
        title: "Find a Mechanic",
        description: "Verified mechanics with live repair tracking",
        href: `${routes.services}#find-mechanic`,
        icon: Wrench,
      },
      {
        title: "Spare Parts & Cars",
        description: "Genuine OEM parts and inspected vehicles",
        href: `${routes.services}#spare-parts`,
        icon: ShoppingBag,
      },
      {
        title: "Product Requests",
        description: "Post what you need and get merchant offers",
        href: `${routes.services}#car-sales`,
        icon: MessageSquarePlus,
      },
      {
        title: "VIN History Check",
        description: "Factory specs, recalls, and service history",
        href: `${routes.services}#vin-check`,
        icon: ShieldCheck,
      },
      {
        title: "Vehicle Rentals",
        description: "Self-drive and chauffeured daily rentals",
        href: `${routes.services}#vehicle-rentals`,
        icon: Car,
      },
      {
        title: "24/7 Towing",
        description: "Fast roadside recovery and towing vans",
        href: `${routes.services}#towing`,
        icon: Truck,
      },
    ],
    footerCta: {
      label: "Mechanic, merchant, or car owner? Join as a partner",
      href: routes.mechanicCenter,
    },
  },
  {
    name: "About",
    href: routes.about,
    columns: 1,
    dropdown: [
      {
        title: "Our Story & Mission",
        description: "How Oga Mechanic simplifies car care in Nigeria",
        href: `${routes.about}#story`,
        icon: Building2,
      },
      {
        title: "Safety & Verification",
        description: "Identity checks and arrival verification codes",
        href: routes.safety,
        icon: ShieldCheck,
      },
      {
        title: "Customer Reviews",
        description: "Real stories from car owners and merchants",
        href: `${routes.about}#reviews`,
        icon: Star,
      },
      {
        title: "Blog & Car Guides",
        description: "Maintenance tips, VIN checks, and roadside advice",
        href: routes.blog,
        icon: BookOpen,
      },
      {
        title: "Pricing & Seller Plans",
        description: "Free for car owners, flexible plans for partners",
        href: routes.pricing,
        icon: CreditCard,
      },
      {
        title: "Fleet Solutions",
        description: "Maintenance and 24/7 recovery for corporate fleets",
        href: routes.fleets,
        icon: Briefcase,
      },
    ],
  },
  {
    name: "Contact",
    href: routes.contact,
    columns: 1,
    dropdown: [
      {
        title: "Contact Support",
        description: "Reach our team by message, email, or phone",
        href: `${routes.contact}#contact`,
        icon: Headphones,
      },
      {
        title: "Help Center",
        description: "Guides for bookings, parts, rentals, and accounts",
        href: routes.helpCenter,
        icon: LifeBuoy,
      },
      {
        title: "Frequently Asked Questions",
        description: "Answers on bookings, VIN checks, and seller plans",
        href: `${routes.contact}#faq`,
        icon: HelpCircle,
      },
      {
        title: "Delete Account",
        description: "Request account or personal data deletion",
        href: routes.deleteAccount,
        icon: UserX,
      },
    ],
  },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();

  const scrollToHash = (hash: string) => {
    const el = document.getElementById(hash);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -96 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Pages without a dark full-bleed hero should start in solid light mode
  const hasLightTop =
    pathname === routes.terms ||
    pathname === routes.privacy ||
    pathname === "/delete-account" ||
    pathname.startsWith("/blog/");

  const isLight = scrolled || hasLightTop;

  const handleMouseEnter = (name: string, hasDropdown: boolean) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(hasDropdown ? name : null);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDropdownLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpenDropdown(null);
    const [targetPath, hash] = href.split("#");
    if (hash && (targetPath === pathname || targetPath === "")) {
      e.preventDefault();
      window.history.replaceState(null, "", href);
      scrollToHash(hash);
    }
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);

    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.slice(1);
      const timer = setTimeout(() => {
        scrollToHash(hash);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [pathname, lenis]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  if (pathname === routes.signup || pathname === routes.verifyOtp) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isLight
            ? "bg-white/90 backdrop-blur-xl border-b border-gray-200/80 shadow-[0_2px_20px_rgba(15,23,42,0.06)] h-20"
            : "bg-transparent border-b border-transparent shadow-none h-24"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full">
          <nav className="flex items-center justify-between h-full">
            {/* Brand Mark + Clean Wordmark */}
            <Link
              href="/"
              className="relative z-50 flex items-center gap-2.5 shrink-0 group focus:outline-none"
            >
              <Image
                src={icons.logo2}
                alt="Oga Mechanic"
                width={32}
                height={40}
                className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                priority
              />
              <span
                className={`text-lg font-bold tracking-tight transition-colors duration-200 ${
                  isLight ? "text-gray-950" : "text-white"
                }`}
              >
                Oga<span className="text-[#D30309]">Mechanic</span>
              </span>
            </Link>

            {/* Center Navigation with Hover Dropdowns */}
            <div className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const isDropdownOpen = openDropdown === item.name;
                const hasDropdown = Boolean(item.dropdown?.length);

                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.name, hasDropdown)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      href={item.href}
                      className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                        isLight
                          ? isActive
                            ? "text-gray-950 font-semibold"
                            : "text-gray-600 font-medium hover:text-gray-950 hover:bg-gray-100/80"
                          : isActive
                          ? "text-white font-semibold"
                          : "text-white/80 font-medium hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className={`absolute inset-0 rounded-full -z-10 ${
                            isLight
                              ? "bg-gray-950/[0.06] ring-1 ring-gray-950/[0.08]"
                              : "bg-white/[0.14] ring-1 ring-white/20 backdrop-blur-sm"
                          }`}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      )}
                      <span>{item.name}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                            isDropdownOpen ? "rotate-180 opacity-100" : ""
                          }`}
                        />
                      )}
                    </Link>

                    {/* Hover Dropdown Panel */}
                    <AnimatePresence>
                      {hasDropdown && isDropdownOpen && item.dropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 ${
                            item.columns === 2 ? "w-[680px]" : "w-[380px]"
                          }`}
                        >
                          <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.14)] border border-gray-200/80 overflow-hidden">
                            <div
                              className={`p-4 grid gap-2 ${
                                item.columns === 2
                                  ? "grid-cols-2"
                                  : "grid-cols-1"
                              }`}
                            >
                              {item.dropdown.map((sub) => {
                                const Icon = sub.icon;
                                return (
                                  <Link
                                    key={sub.title}
                                    href={sub.href}
                                    onClick={(e) =>
                                      handleDropdownLinkClick(e, sub.href)
                                    }
                                    className="group flex items-start gap-3.5 p-3.5 rounded-xl hover:bg-gray-50 transition-colors duration-150"
                                  >
                                    <div className="w-9 h-9 rounded-lg bg-red-50 text-[#D30309] flex items-center justify-center shrink-0 group-hover:bg-[#D30309] group-hover:text-white transition-colors duration-150">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#D30309] transition-colors">
                                        {sub.title}
                                      </div>
                                      <p className="text-xs text-gray-500 leading-snug mt-0.5">
                                        {sub.description}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>

                            {item.footerCta && (
                              <Link
                                href={item.footerCta.href}
                                onClick={() => setOpenDropdown(null)}
                                className="flex items-center justify-between px-5 py-3 bg-gray-50 border-t border-gray-100 text-xs font-semibold text-gray-700 hover:text-[#D30309] transition-colors"
                              >
                                <span>{item.footerCta.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                href={`${routes.contact}#faq`}
                onClick={(e) => {
                  if (pathname === routes.contact) {
                    e.preventDefault();
                    scrollToHash("faq");
                  }
                }}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isLight
                    ? "text-gray-600 hover:text-gray-950"
                    : "text-white/80 hover:text-white"
                }`}
              >
                FAQ
              </Link>

              <Link
                href={routes.signup}
                className={`group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isLight
                    ? "bg-[#D30309] hover:bg-[#b50208] text-white shadow-sm hover:shadow-md"
                    : "bg-white hover:bg-gray-100 text-gray-950 shadow-sm"
                }`}
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className={`md:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-lg border transition-colors ${
                mobileMenuOpen
                  ? "bg-white/10 border-white/15 text-white"
                  : isLight
                  ? "bg-gray-100 border-gray-200 text-gray-900 hover:bg-gray-200"
                  : "bg-white/10 border-white/15 text-white hover:bg-white/20"
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#0B0F17]/98 backdrop-blur-xl md:hidden flex items-center justify-center"
          >
            <div className="flex flex-col items-center justify-between h-full py-24 w-full max-w-sm px-6">
              {/* Menu Items */}
              <div className="flex flex-col gap-5 w-full text-center mt-10">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className={`text-3xl font-semibold tracking-tight transition-colors duration-200 ${
                          isActive
                            ? "text-white"
                            : "text-white/55 hover:text-white"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Footer Actions */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="w-full flex flex-col gap-5"
              >
                <div className="h-px bg-white/10 w-full" />

                <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/60">
                  <Link
                    href={routes.mechanicCenter}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-white transition-colors"
                  >
                    Mechanic Center
                  </Link>
                  <Link
                    href={routes.safety}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-white transition-colors"
                  >
                    Safety
                  </Link>
                  <Link
                    href={routes.helpCenter}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-white transition-colors"
                  >
                    Help Center
                  </Link>
                  <Link
                    href={routes.blog}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-white transition-colors"
                  >
                    Blog
                  </Link>
                  <Link
                    href={routes.pricing}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </Link>
                  <Link
                    href={routes.fleets}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-white transition-colors"
                  >
                    Fleets
                  </Link>
                </div>

                <div className="flex justify-center gap-6 text-white/60">
                  <button
                    type="button"
                    className="flex items-center gap-2 text-sm hover:text-white transition-colors"
                    onClick={() => {
                      router.push(routes.contact);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Phone className="w-4 h-4" />
                    <span>Support</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-2 text-sm hover:text-white transition-colors"
                    onClick={() => {
                      router.push(`${routes.contact}#faq`);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Mail className="w-4 h-4" />
                    <span>FAQ</span>
                  </button>
                </div>

                <Link
                  href={routes.signup}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#D30309] hover:bg-[#b50208] text-white font-semibold text-base transition-colors"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;