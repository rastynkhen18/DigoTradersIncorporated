"use client";

import React from "react";
import Link from "next/link";

const ReadyToShip: React.FC = () => {
  return (
    <div>
      <section className="p-6 rounded-2xl max-w-[400px] mt-8 flex flex-col" style={{
        background: 'linear-gradient(to top, var(--primary-accent), var(--primary-color))'
      }}>
        <h1 className="text-xl text-[var(--white-color)] font-bold">📦Ready to Ship Smarter?</h1>
        <p className='text-base text-[var(--white-color)]'>Send us a message and our logistics team will assist you within the hour.</p>
        <Link href="/contact"><button className="mt-3 px-4 py-2 bg-[var(--white-color)] rounded-lg font-bold w-full cursor-pointer">Request a Quote</button></Link>
      </section>
    </div>
  );
}

export default ReadyToShip;
