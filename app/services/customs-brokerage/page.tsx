"use client";

import Link from "next/link";
import Image from "next/image";
import FadeInOnView from "@/components/FadeInOnView";
import ReadyToShip from "@/components/ReadyToShip";
import ServicesSidebar from "@/components/ServicesSidebar";
import Header2 from "@/components/Header2";
import ServicesBackgroundImage from "@/assets/images/services-bg.png";
import CustomBrokerageImg1 from "@/assets/images/servicesCustomBrokerageImg1.png";
import CustomBrokerageImg2 from "@/assets/images/servicesCustomBrokerageImg2.png";
import { BadgeCheck, FileText, ReceiptText, ShieldCheck, Timer } from "lucide-react";
import Footer from "@/components/Footer";

export default function CustomBrokerage() {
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
                        className="text-xl md:text-xl font-bold text-[var(--white-color)] p-3 rounded-lg w-full"
                        style={{
                            background: "linear-gradient(to left, var(--primary-color), var(--primary-accent))",
                        }}
                    >
                        Custom Brokerage
                    </h1>

                    <FadeInOnView>
                        <h2 className="text-xl md:text-xl font-bold">Smooth Borders. Fast Clearance. Zero Hassle.</h2>
                    </FadeInOnView>

                    <FadeInOnView>
                        <p className="text-base md:text-base">
                            When your goods cross international borders, the paperwork shouldn’t slow you down. Our expert Customs Brokerage team handles all import and export requirements — so you can focus on your
                            business while we handle compliance.
                        </p>
                    </FadeInOnView>

                    <FadeInOnView>
                        <Image src={CustomBrokerageImg1} alt="Custom Brokerage" className="w-full rounded-lg" priority />
                    </FadeInOnView>

                    <div
                        className="w-full rounded-2xl"
                        style={{
                            background: "linear-gradient(to top, var(--secondary-color), var(--secondary-accent), black)",
                        }}
                    >
                        <section className="flex flex-col md:flex-row m-5">
                            <div className="p-5">
                                <FadeInOnView>
                                    <h2 className="text-xl md:text-2xl font-bold  mb-2 text-[var(--primary-color)]">From Paperwork to Port — We Clear the Way for Your Cargo.</h2>
                                </FadeInOnView>

                                <FadeInOnView>
                                    <p className=" text-base md:text-base text-[var(--white-color)]">
                                        Navigating customs can be complex, but we simplify it for you. Our expert team ensures your cargo meets all legal and regulatory requirements — so you avoid delays, penalties, or extra
                                        costs.
                                    </p>
                                </FadeInOnView>

                                <FadeInOnView>
                                    <Image src={CustomBrokerageImg2} alt="Freight Process" className="w-full rounded-lg my-4" />
                                </FadeInOnView>

                                <FadeInOnView>
                                    <div className="flex justify-center items-center flex-col">
                                        <p className="text-base font-medium text-[var(--primary-color)] text-center">Have Questions?</p>
                                        <Link href="/contact">
                                            <button className="mt-2 px-4 py-2 bg-[var(--primary-color)] text-[var(--white-color)] rounded-full text-center font-bold cursor-pointer">
                                                Talk to an Expert
                                            </button>
                                        </Link>
                                    </div>
                                </FadeInOnView>
                            </div>

                            <FadeInOnView>
                                <div className="bg-[var(--white-color)] flex flex-col gap-5 p-5 px-5 h-full  justify-center rounded-lg ">
                                    {[
                                        { icon: <FileText size={30} />, label: "Complete Documentation" },
                                        { icon: <ReceiptText size={30} />, label: "Taxes, Duties & Fees" },
                                        { icon: <ShieldCheck size={30} />, label: "Customs Clearance" },
                                        { icon: <BadgeCheck size={30} />, label: "Regulatory Compliance" },
                                        { icon: <Timer size={30} />, label: "Faster Border Processing", isLast: true },
                                    ].map((step, index) => (
                                        <div key={step.label} className="relative flex items-center gap-5">
                                            {index < 4 && <div className="absolute left-6 top-[50%] translate-y-1/2 w-1 h-full bg-[var(--primary-color)] z-0"></div>}
                                            <div
                                                className={`z-10 p-3 rounded-full ${step.isLast ? "bg-[var(--green-color)]" : "bg-[var(--primary-color)]"} text-[var(--white-color)]`}
                                            >
                                                {step.icon}
                                            </div>
                                            <p className="text-base md:text-base font-bold ">{step.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </FadeInOnView>
                        </section>

                        <div className="p-5">
                            <FadeInOnView>
                                <h2 className="text-xl font-bold mt-6 text-[var(--primary-color)]">STEP BY STEP PROCESS</h2>
                            </FadeInOnView>

                            <div className="mt-4 space-y-4">
                                <FadeInOnView>
                                    <div>
                                        <h3 className="text-xl font-bold text-[var(--white-color)]">1. Complete Documentation</h3>
                                        <p className="text-sm md:text-base text-[var(--white-color)]">
                                            We prepare all necessary import/export paperwork, permits, and customs declarations — fully compliant with Philippine and international regulations.
                                        </p>
                                    </div>
                                </FadeInOnView>

                                <FadeInOnView>
                                    <div>
                                        <h3 className="text-xl  font-bold text-[var(--white-color)]">2. Taxes, Duties & Fees</h3>
                                        <p className="text-sm md:text-base text-[var(--white-color)]">We compute and process tariffs, VAT, and other duties — ensuring there are no surprises upon arrival.</p>
                                    </div>
                                </FadeInOnView>

                                <FadeInOnView>
                                    <div>
                                        <h3 className="text-xl font-bold text-[var(--white-color)]">3. Customs Clearance</h3>
                                        <p className="text-sm md:text-base text-[var(--white-color)]">Our licensed brokers liaise directly with customs officials to get your cargo cleared fast and legally.</p>
                                    </div>
                                </FadeInOnView>

                                <FadeInOnView>
                                    <div>
                                        <h3 className="text-xl  font-bold text-[var(--white-color)]">4. Regulatory Compliance</h3>
                                        <p className="text-sm md:text-base text-[var(--white-color)]">We ensure your cargo meets all trade laws and government agency requirements (e.g., FDA, BOC, DA, DTI).</p>
                                    </div>
                                </FadeInOnView>
                            </div>
                        </div>
                    </div>

                    <FadeInOnView>
                        <section className=" w-full">
                            <h1 className="text-xl font-bold w-full text-[var(--primary-color)] mb-2">Why It Matters</h1>
                            <p className="text-sm md:text-base">Without proper brokerage, your cargo can be delayed, penalized, or confiscated. We eliminate that risk by managing the entire clearance process - the smart way.</p>
                        </section>
                    </FadeInOnView>

                    <FadeInOnView>
                        <ReadyToShip />
                    </FadeInOnView>
                </main>
            </section>
            <Footer />
        </div>
    );
}
