"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/assets/DigoTradersIncorporatedLogo.svg";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  { to: "/services/airfreight", label: "Air Freight" },
  { to: "/services/seafreight", label: "Sea Freight" },
  { to: "/services/trucking-services", label: "Trucking Services" },
  { to: "/services/customs-brokerage", label: "Custom Brokerage" },
  { to: "/services/renewal-of-amo-certificate", label: "Renewal of AMO Certificate" },
  { to: "/services/accreditation-of-import-license", label: "Accreditation of Import License" },
];

const Header2: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const desktopServicesRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);

    const handleClickOutside = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
      if (
        servicesOpen &&
        desktopServicesRef.current &&
        !desktopServicesRef.current.contains(e.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [servicesOpen]);

  const getLinkClass = (href: string) => (pathname === href ? "border-b-2 border-[var(--primary-color)] m-0 p-0" : "text-inherit");

  const getDropdownLinkClass = (href: string) =>
    `block w-full text-left py-2 transition-colors ${pathname === href ? "text-[var(--primary-color)] bg-gray-50 font-bold text-sm px-5" : "text-[#1e1e1e] hover:bg-gray-100 font-normal text-sm leading-[1] px-5"}`;

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-[var(--white-color)] text-[var(--secondary-color)] shadow-md" : "text-[var(--white-color)]"}`}>
      <div className="flex justify-between md:justify-around items-center h-16 px-5">
        <div className="flex justify-center items-center gap-3">
          <Link href="/">
            <Image src={Logo} alt="Digo Traders Incorporated Logo" className="cursor-pointer" width={72} height={48} />
          </Link>
          <h1 className="text-[var(--primary-color)] text-xl md:text-xl font-bold">Digo Traders Inc.</h1>
        </div>

        <nav className={`hidden md:flex justify-center items-center gap-10 ${scrolled ? "text-[var(--secondary-color)]" : "text-[var(--white-color)]"}`}>
          <Link href="/" className={getLinkClass("/")}>Home</Link>
          <Link href="/about" className={getLinkClass("/about")}>About</Link>
          <Link href="/contact" className={getLinkClass("/contact")}>Contact</Link>

          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)} ref={desktopServicesRef}>
            <button type="button" className={`flex items-center gap-1 focus:outline-none ${servicesOpen ? "text-[var(--primary-color)]" : ""}`}>
              <Link href="/services" className={getLinkClass("/services")}>Services</Link>
              <ChevronDown size={16} className={`transition-transform duration-200 cursor-pointer ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  ref={dropdownRef}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 w-72 bg-[var(--white-color)] shadow-lg rounded-md overflow-hidden py-2 z-50"
                >
                  {services.map((s) => (
                    <Link key={s.to} href={s.to} className={getDropdownLinkClass(s.to)} onClick={() => setServicesOpen(false)}>
                      {s.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="hidden md:block">
          <Link href="/contact">
            <button
              className="text-[var(--white-color)] px-6 py-2 rounded-full cursor-pointer"
              style={{
                background: "linear-gradient(to left, var(--primary-accent), var(--primary-color))",
              }}
            >
              Contact Us
            </button>
          </Link>
        </div>

        <div className="md:hidden z-20">
          {isOpen ? (
            <X size={28} onClick={() => setIsOpen(false)} className={`cursor-pointer ${scrolled ? "text-[var(--secondary-color)]" : "text-[var(--white-color)]"}`} />
          ) : (
            <Menu size={28} onClick={() => setIsOpen(true)} className={`cursor-pointer ${scrolled ? "text-[var(--secondary-color)]" : "text-[var(--white-color)]"}`} />
          )}
        </div>
      </div>

      <div
        ref={mobileMenuRef}
        className={`absolute z-40 top-16 left-0 w-full ${scrolled ? "bg-[var(--white-color)] text-[var(--secondary-color)]" : "bg-[var(--white-color)] text-[var(--secondary-color)]"} flex flex-col items-start gap-6 px-10 py-5  transition-all duration-300 md:hidden ${isOpen ? "translate-x-0 opacity-100" : "-translate-x-[-130%] opacity-0 pointer-events-none"} ${scrolled ? "text-[var(--secondary-color)]" : "text-[var(--secondary-color)]"}`}>
        <Link href="/" className={getLinkClass("/")} onClick={() => setIsOpen(false)}>Home</Link>
        <Link href="/about" className={getLinkClass("/about")} onClick={() => setIsOpen(false)}>About</Link>
        <Link href="/contact" className={getLinkClass("/contact")} onClick={() => setIsOpen(false)}>Contact</Link>

        <button type="button" className="flex items-center justify-between gap-1 w-full" onClick={() => setMobileServicesOpen((p) => !p)}>
          <span className="flex-1 text-left">
            <Link href="/services" className={getLinkClass("/services")}>Services</Link>
          </span>
          <ChevronDown size={16} className={`transition-transform duration-200 cursor-pointer ${mobileServicesOpen ? "rotate-180" : ""}`} />
        </button>

        <AnimatePresence>
          {mobileServicesOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full flex flex-col gap-1 overflow-hidden"
            >
              {services.map((s) => (
                <Link
                  key={s.to}
                  href={s.to}
                  className={getDropdownLinkClass(s.to)}
                  onClick={() => {
                    setIsOpen(false);
                    setMobileServicesOpen(false);
                  }}
                >
                  {s.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <Link href="/contact">
          <button
            className="text-[var(--white-color)] px-6 py-2 rounded-full cursor-pointer"
            style={{
              background: "linear-gradient(to left, var(--primary-accent), var(--primary-color))",
            }}
          >
            Contact Us
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header2;
