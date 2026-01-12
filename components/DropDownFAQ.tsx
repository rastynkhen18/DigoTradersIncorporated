"use client";

import React, { useState, useRef } from "react";
import { FaChevronDown } from "react-icons/fa";
const faqs = [
  {
    question: "Step 1: Consultation & Requirements for customs processing",
    answer: `
    Get in touch with Digo Traders through email or phone.  

    Provide details about your shipment—type of goods, country of origin, and delivery timeline.  

    Our team will advise you on:  
      • The required customs documents  
      • Permits or licenses you may need  
      • Estimated duties, taxes, and processing timeframe  
    `,
  },
  {
    question: "Step 2: Lodgment of import and export declaration",
    answer: `
    Digo Traders prepares and submits your import or export declaration to customs.  

    • Assistance for new importers in applying for an Import License  
    • Renewal support for existing permits or certificates  
    • Proper filing to ensure compliance and avoid delays  
    `,
  },
  {
    question: "Step 3: Final assessment of customs duties",
    answer: `
    We coordinate with customs for accurate evaluation of duties and taxes.  

    • Verification of HS codes and tariff classifications  
    • Transparent breakdown of duties, VAT, and other charges  
    • Ensuring compliance to prevent penalties or shipment holds  
    `,
  },
  {
    question: "Step 4: Final delivery for trucking services",
    answer: `
    After clearance, Digo Traders handles the release of your shipment.  

    • Payment and settlement of customs duties and tariffs  
    • Completion of permits and supporting paperwork  
    • Preparation for secure transport to your chosen location  
    `,
  },
];

const DropdownFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const contentRefs = useRef<Array<HTMLDivElement | null>>([]);

  const toggleDropdown = (index: number) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div className="flex flex-col gap-2">
      {faqs.map((faq, index) => {
        const isOpen = index === openIndex;
        const height = isOpen ? `${contentRefs.current[index]?.scrollHeight ?? 0}px` : "0px";

        return (
          <div key={index} className="text-[var(--primary-color)] border-none rounded-xl shadow-sm bg-[var(--white-color)] p-2 sm:p-2 lg:p-3 transition-all duration-300">
            <button onClick={() => toggleDropdown(index)} className="w-full flex items-center justify-between text-left md:text-base text-sm font-semibold focus:outline-none cursor-pointer">
              <span>{faq.question}</span>
              <FaChevronDown className={`transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`} />
            </button>

            <div
              ref={(el) => {
                contentRefs.current[index] = el;
              }}
              style={{ height }}
              className="overflow-hidden transition-all duration-300 ease-in-out"
            >
              <p className="mt-3 text-sm text-[var(--gray-accent)] whitespace-pre-wrap">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DropdownFAQ;
