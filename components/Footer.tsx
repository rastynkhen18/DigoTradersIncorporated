"use client";

import React from "react";
import Image from "next/image";
import Logo from "@/assets/DigoTradersIncorporatedLogo.svg";
import FacebookLogo from "@/assets/images/Facebook_Logo_Secondary1.svg";
import InstagramLogo from "@/assets/images/Instagram_Glyph_White1.svg";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--secondary-accent)] text-[var(--white-color)] pt-10 px-6 md:px-20 pb-6">
      <div className="grid md:grid-cols-6 gap-4 border-b border-[var(--gray-accent)] pb-10">
        <div className="col-span-3 md:col-span-2 flex flex-col justify-center items-center text-justify gap-1 w-full md:justify-start md:items-start md:text-left md:max-w-[330px]">
          <Image src={Logo} alt="Digo Traders Inc." width={144} height={144} className="w-36 h-auto" />
          <h1 className="tracking-[0.3em]">TRADERS INC.</h1>
          <p className="flex text-[var(--gray-color)] text-sm">
            Digo Traders Inc. helps individuals and businesses with local and international import and export, managing everything from paperwork to delivery.
          </p>
        </div>

        <div className="w-full">
          <h2 className="font-semibold text-base text-[var(--primary-color)] mb-2">Quick Links</h2>
          <ul className="space-y-1 text-sm text-[var(--gray-color)]">
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/about">About</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/services">Services</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="w-full">
          <h2 className="font-semibold text-base text-[var(--primary-color)] mb-2">Services</h2>
          <ul className="space-y-1 text-sm text-[var(--gray-color)]">
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/services/airfreight">Air Freight</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/services/seafreight">Sea Freight</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/services/trucking-services">Trucking Services</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/services/customs-brokerage">Custom Brokerage</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/services/renewal-of-amo-certificate">AMO Certification</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/services/accreditation-of-import-license">Accreditation of Import License</Link>
            </li>
          </ul>
        </div>

        <div className="w-full">
          <h2 className="font-semibold text-base text-[var(--primary-color)] mb-2 hover:text-[var(--primary-color)]">About</h2>
          <ul className="space-y-1 text-sm text-[var(--gray-color)]">
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/about">Mission</Link>
            </li>
            <li className="hover:text-[var(--primary-color)]">
              <Link href="/about">Vision</Link>
            </li>
          </ul>
        </div>

        <div className="col-span-3 md:col-span-1 flex flex-col items-center text-center mt-4 md:mt-0 md:items-start md:text-left mx-auto md:mx-0">
          <h2 className="font-semibold text-lg text-[var(--primary-color)] mb-2">Follow Us</h2>
          <div className="flex space-x-4 cursor-pointer">
            <a href="https://www.facebook.com/profile.php?id=61577367794634" target="_blank" rel="noreferrer" aria-label="Facebook">
              <Image src={FacebookLogo} alt="Facebook" width={24} height={24} className="hover:opacity-80" />
            </a>
            <a href="https://www.instagram.com/digotradersincorporated" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Image src={InstagramLogo} alt="Instagram" width={24} height={24} className="hover:opacity-80" />
            </a>
          </div>
        </div>
      </div>

      <div className="flex md:flex-row justify-center items-center mt-6 text-xs text-[var(--gray-color)]">
        <p>© 2025 Digo Traders Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
