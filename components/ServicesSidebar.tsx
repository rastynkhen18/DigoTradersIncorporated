"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ServicesSidebar: React.FC = () => {
  const baseClass = "px-4 py-2 rounded transition";
  const activeClass = "text-[var(--white-color)] rounded-lg bg-gradient-to-r from-[var(--primary-accent)] to-[var(--primary-color)]";
  const hoverClass = "hover:bg-[#cdcdcd] rounded-lg";

  const pathname = usePathname();

  const normalizePath = (path?: string | null) => (path ? path.replace(/\/+$/, "") : path);
  const getLinkClass = (href: string) =>
    `${baseClass} ${normalizePath(pathname) === normalizePath(href) ? activeClass : hoverClass}`;

  return (
    <aside className="hidden lg:flex w-[300px] p-5 bg-[#e2e2e2] flex-col gap-10 font-normal text-sm">
      <nav className="flex flex-col gap-1 ">
        <h2 className="text-base font-bold mb-3 ">Our Services</h2>

        <Link className={getLinkClass("/services/airfreight")} href="/services/airfreight">
          Air Freight
        </Link>
        <Link className={getLinkClass("/services/seafreight")} href="/services/seafreight">
          Sea Freight
        </Link>
        <Link className={getLinkClass("/services/customs-brokerage")} href="/services/customs-brokerage">
          Custom Brokerage
        </Link>
        <Link className={getLinkClass("/services/trucking-services")} href="/services/trucking-services">
          Trucking Services
        </Link>
        <Link className={getLinkClass("/services/domestic-transfer")} href="/services/domestic-transfer">
          Domestic Transport
        </Link>
        <Link className={getLinkClass("/services/renewal-of-amo-certificate")} href="/services/renewal-of-amo-certificate">
          Renewal of AMO Certificate
        </Link>
        <Link className={getLinkClass("/services/accreditation-of-import-license")} href="/services/accreditation-of-import-license">
          Accreditation of Import License
        </Link>
      </nav>

      <nav className="flex flex-col gap-1">
        <h2 className="text-base font-bold mb-1">About</h2>
        <Link className={getLinkClass("/about")} href="/about">
          Mission/Vision
        </Link>
        <Link className={getLinkClass("/about")} href="/about">
          About Digo Traders
        </Link>
      </nav>

      <nav className="flex flex-col gap-1">
        <h2 className="text-base font-bold mb-1">Contact Us</h2>
        <Link className={getLinkClass("/contact")} href="/contact">
          Email
        </Link>
        <Link className={getLinkClass("/contact")} href="/contact">
          Facebook
        </Link>
        <Link className={getLinkClass("/contact")} href="/contact">
          Tel. No
        </Link>
        <Link className={getLinkClass("/contact")} href="/contact">
          Mobile No
        </Link>
      </nav>
    </aside>
  );
};

export default ServicesSidebar;
