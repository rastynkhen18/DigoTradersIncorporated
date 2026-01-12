"use client";

import Image from "next/image";
import FadeInOnView from "@/components/FadeInOnView";
import LetsTalkStrategy from "@/components/LetsTalkStrategy";
import ServicesSidebar from "@/components/ServicesSidebar";
import Header2 from "@/components/Header2";
import ServicesBackgroundImage from "@/assets/images/services-bg.png";
import TruckingServicesImage from "@/assets/images/trucking.png";
import Footer from "@/components/Footer";

export default function TruckingServices() {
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
                        Trucking Services
                    </h1>

                    <FadeInOnView>
                        <h1 className="text-xl font-bold md:xl">Ship Smart. Save Big. Stay Compliant.</h1>
                    </FadeInOnView>

                    <FadeInOnView>
                        <p className="text:sm md:text-base text-justify">
                            At Digo Traders, we specialize in providing reliable, efficient, and cost-effective trucking solutions tailored to your logistics and
                            transportation needs. Our diverse fleet is designed to handle a wide range of cargo, ensuring your goods are delivered safely, securely,
                            and on time—every time.
                        </p>
                    </FadeInOnView>

                    <Image src={TruckingServicesImage} alt="TruckingServicesImage" className="w-full max-w-4xl mx-auto rounded-2xl" priority />

                    <FadeInOnView>
                        <div
                            className="p-5 gap-10 rounded-2xl"
                            style={{
                                background: "linear-gradient(to top, var(--secondary-color), var(--secondary-accent), black)",
                            }}
                        >
                            <FadeInOnView>
                                <h2 className="text-xl font-bold mt-6 text-[var(--primary-color)]">Our Fleet & Services</h2>
                            </FadeInOnView>

                            <div className="mt-4 space-y-4">
                                {[
                                    {
                                        title: "1x40 Chassis",
                                        desc: "Designed for transporting standard 40-foot containers with maximum stability and efficiency.",
                                    },
                                    {
                                        title: "1x20 Chassis",
                                        desc: "A flexible and cost-effective solution for hauling 20-foot containers.",
                                    },
                                    {
                                        title: "Lowbed Trailers",
                                        desc: "Specialized trailers built for heavy equipment, oversized loads, and construction machinery.",
                                    },
                                    {
                                        title: "Flatbed Truck",
                                        desc: "The ideal choice for oversized cargo such as steel, pipes, lumber, and industrial materials.",
                                    },
                                    {
                                        title: "Straight Chassis",
                                        desc: "A dependable option for container transport with secure and stable load handling.",
                                    },
                                    {
                                        title: "Tanker Truck",
                                        desc: "Safe and compliant transportation for liquid products, including water, fuel, and chemicals.",
                                    },
                                    {
                                        title: "Wingvan Truck",
                                        desc: "Fully covered cargo solution to protect weather-sensitive and high-value goods during transit.",
                                    },
                                    {
                                        title: "10-Wheeler Forward Truck",
                                        desc: "A heavy-duty truck built for bulk shipments and long-distance delivery requirements.",
                                    },
                                    {
                                        title: "6-Wheeler Forward Truck",
                                        desc: "Versatile mid-size transport for commercial goods and medium-volume deliveries.",
                                    },
                                    {
                                        title: "4-Wheeler Forward Truck",
                                        desc: "Compact and efficient, perfect for lighter loads and urban distribution.",
                                    },
                                    {
                                        title: "Boom Truck",
                                        desc: "Equipped with a hydraulic crane for lifting, loading, and transporting heavy equipment and materials.",
                                    },
                                    {
                                        title: "Elf Open Truck",
                                        desc: "Quick, reliable transport for small to medium-sized cargo, ensuring fast and flexible deliveries.",
                                    },
                                ].map((item) => (
                                    <FadeInOnView key={item.title}>
                                        <div className="space-y-2">
                                            <h3 className="text-xl font-bold text-[var(--white-color)]">{item.title}</h3>
                                            <p className="text-sm md:text-base text-[var(--white-color)]">{item.desc}</p>
                                        </div>
                                    </FadeInOnView>
                                ))}
                            </div>
                        </div>
                    </FadeInOnView>

                    <FadeInOnView>
                        <div className="flex justify-center items-start flex-col mt-3 p-2 gap-3">
                            <h1 className="text-xl font-bold text-[var(--primary-color)] ">Why Choose Us?</h1>
                            <p className="text:base md:text-base">✅ Comprehensive fleet to suit every transport need</p>
                            <p className="text:base md:text-base">✅ On-time, reliable, and safe delivery services</p>
                            <p className="text:base md:text-base">✅ Professional drivers and experienced operators</p>
                            <p className="text:base md:text-base">✅ Competitive and transparent pricing</p>
                        </div>
                    </FadeInOnView>

                    <FadeInOnView>
                        <LetsTalkStrategy />
                    </FadeInOnView>
                </main>
            </section>
            <Footer />
        </div>
    );
}
