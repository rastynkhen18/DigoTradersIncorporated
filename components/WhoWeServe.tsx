"use client";

import React from "react";
import { Package, ShoppingCart, Truck, Factory, Building2 } from "lucide-react";

const clientData = [
  { icon: <Package size={24} />, label: "SMEs" },
  { icon: <ShoppingCart size={24} />, label: "E-Commerce" },
  { icon: <Truck size={24} />, label: "Distributors" },
  { icon: <Factory size={24} />, label: "Manufacturer" },
  { icon: <Building2 size={24} />, label: "Large Enterprises" },
];

const WhoWeServeSlideshow: React.FC = () => {
  const repeatedClients = [...clientData, ...clientData, ...clientData];

  return (
    <div className="overflow-hidden relative w-full  bg-[var(--white-color)] flex flex-col items-center text-center">
      <h2 className="text-xl md:text-2xl font-bold text-[var(--primary-color)] py-3 ">Who We Serve</h2>

      <div className="relative w-full">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-10 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="slideshow-viewport ">
          <div className="slideshow-track">
            {repeatedClients.map((item, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row items-center gap-2 cursor-pointer hover:text-[var(--primary-color)] transition-colors shrink-0 text-[var(--gray-color)] font-semibold px-6"
              >
                {item.icon}
                <p className="text-sm md:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs md:text-sm text-[var(--gray-color)] py-3">Trusted by Small Businesses, E-Commerce Stores, and Corporations</p>
      </div>

      <style jsx>{`
        .slideshow-viewport {
          overflow: hidden;
          width: 100%;
        }

        .slideshow-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: scroll-infinite 20s linear infinite;
        }

        @keyframes scroll-infinite {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
      `}</style>
    </div>
  );
};

export default WhoWeServeSlideshow;
