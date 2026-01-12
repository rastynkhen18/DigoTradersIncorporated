"use client";

import Image from "next/image";
import FadeInOnView from "@/components/FadeInOnView";
import ReadyToShip from "@/components/ReadyToShip";
import ServicesSidebar from "@/components/ServicesSidebar";
import Header2 from "@/components/Header2";
import ServicesBackgroundImage from "@/assets/images/services-bg.png";
import FclImage1 from "@/assets/images/servicesFcl-img.png";
import FclImage2 from "@/assets/images/servicesFcl-img2.png";
import Footer from "@/components/Footer";

import { Package, ShieldCheck, Timer } from "lucide-react";

export default function Seafreight() {
  return (
    <div>
      <Header2 />
      <section className="relative flex justify-center items-center flex-col h-[300px] overflow-hidden">
        <Image
          src={ServicesBackgroundImage}
          alt="Services background"
          fill
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black opacity-70 z-10" />

        <div className="relative z-20 text-center px-6 pt-16 w-full">
          <h1 className="text-xl md:text-3xl text-[var(--primary-color)] py-1 font-bold">SERVICES</h1>
          <p className="text-sm md:text-base text-[var(--white-color)]">
            Trusted logistics solutions tailored to meet industry standards and business demands.
          </p>
        </div>
      </section>

      <section className="container mx-auto flex">
        <ServicesSidebar />
        <main className="flex flex-col justify-start items-start text-left w-full max-w-3xl p-6 gap-6">
          <h1
            className="text-xl md:xl font-bold text-[var(--white-color)] p-3 rounded-lg w-full"
            style={{
              background: "linear-gradient(to left, var(--primary-color), var(--primary-accent))",
            }}
          >
            International FCL & LCL Shipment
          </h1>

          <FadeInOnView>
            <h1 className="text-xl font-bold md:xl">Flexible Container Solutions for Your Global Cargo Needs</h1>
          </FadeInOnView>

          <FadeInOnView>
            <p className="text-sm md:text-base text-justify">
              Whether you’re shipping a few pallets or filling an entire container, we provide tailored solutions through Full Container Load (FCL) or
              Less than Container Load (LCL) — helping you save time and money on international shipments.
            </p>
          </FadeInOnView>

          <FadeInOnView>
            <Image src={FclImage1} alt="FclImage1" className="w-full max-w-4xl mx-auto" priority />
          </FadeInOnView>

          <section>
            <FadeInOnView>
              <button
                className="text-[var(--white-color)] w-full rounded-xl font-bold mb-2 px-2 py-2"
                style={{
                  background: "linear-gradient(to right, var(--primary-color), var(--primary-accent))",
                }}
              >
                What We Offer
              </button>
            </FadeInOnView>

            <div
              className="p-5 rounded-lg "
              style={{
                background: "linear-gradient(to top, var(--secondary-color), var(--secondary-accent))",
              }}
            >
              <FadeInOnView>
                <h1 className="text-xl font-bold md:4xl text-[var(--primary-color)] mb-5">FCL (Full Container Load)</h1>
              </FadeInOnView>

              <FadeInOnView>
                <h2 className="font-bold text-[var(--white-color)] mb-2">What is FCL?</h2>
              </FadeInOnView>

              <FadeInOnView>
                <p className="md:text:base text-sm text-[var(--white-color)] mb-2 text-justify">
                  FCL stands for Full Container Load, a shipping method where one shipper uses the entire container space for their cargo — even if the
                  container isn’t completely full.
                </p>
              </FadeInOnView>

              <FadeInOnView>
                <Image src={FclImage2} alt="FclImage2" className="w-full max-w-4xl mx-auto mb-2" />
              </FadeInOnView>

              <FadeInOnView>
                <p className="md:text-base text-sm  text-[var(--white-color)] mb-2 text-justify">
                  In FCL shipping, the entire container (e.g., 20ft or 40ft) is booked by a single shipper, regardless of whether they use all the space
                  or not. This method ensures that the container contains only your goods, not shared with others, providing greater control, security,
                  and efficiency.
                </p>
              </FadeInOnView>

              <FadeInOnView>
                <div className="flex flex-col items-center text-center bg-[var(--white-color)] rounded-lg p-3">
                  <h1 className="text-xl font-semibold mb-6 text-[var(--primary-color)]">Perfect When You're Shipping:</h1>

                  <div className="flex flex-row gap-8">
                    <div className="flex flex-col items-center gap-2">
                      <div className="bg-[var(--primary-color)] p-3 rounded-full">
                        <Package size={24} className="text-white" />
                      </div>
                      <p className="text-base font-bold">Bulk Shipments</p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <div className="bg-[var(--primary-color)] p-3 rounded-full">
                        <ShieldCheck size={24} className="text-white" />
                      </div>
                      <p className="text-base font-bold">Fragile or sensitive cargo</p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <div className="bg-[var(--primary-color)] p-3 rounded-full">
                        <Timer size={24} className="text-white" />
                      </div>
                      <p className="text-base font-bold">Urgent timelines</p>
                    </div>
                  </div>
                </div>
              </FadeInOnView>
            </div>
          </section>

          <FadeInOnView>
            <ReadyToShip />
          </FadeInOnView>
        </main>
      </section>
      <Footer />
    </div>
  );
}
