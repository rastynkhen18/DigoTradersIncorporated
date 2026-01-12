"use client";

import React from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import Header2 from "@/components/Header2";
import FadeInOnView from "@/components/FadeInOnView";
import ServicesBackgroundImage from "@/assets/images/services-bg.png";
import ServicesSeaFreight from "@/assets/images/servicesSeaFreight.png";
import ServicesAirFreight from "@/assets/images/servicesAirFreight.png";
import ServicesCustomBrokerage from "@/assets/images/servicesCustomBrokerageImg1.png";
import ServicesTrucking from "@/assets/images/trucking.png";
import ServicesRenewal from "@/assets/images/servicesRenewal.png";
import ServicesAccreditation from "@/assets/images/servicesAccreditation.png";
import Footer from "@/components/Footer";

type ServiceCard = {
	img: StaticImageData;
	alt: string;
	title: string;
	description: string;
	button: string;
	link: string;
};

const data: ServiceCard[] = [
	{
		img: ServicesAirFreight,
		alt: "ServicesAirFreight",
		title: "Air Freight",
		description: "For faster deliveries, We manage shipping goods via air cargo internationally.",
		button: "Read More",
		link: "/services/airfreight",
	},
	{
		img: ServicesSeaFreight,
		alt: "ServicesSeaFreight",
		title: "Sea Freight",
		description: "Ship your goods worldwide, whether full load or shared.",
		button: "Read More",
		link: "/services/seafreight",
	},
	{
		img: ServicesTrucking,
		alt: "ServicesTrucking",
		title: "Trucking Services",
		description: "We provide reliable transport for containers, equipment, and delivered safely, on time, and cost-efficiently.",
		button: "Read More",
		link: "/services/trucking-services",
	},
	{
		img: ServicesCustomBrokerage,
		alt: "ServicesCustomBrokerage",
		title: "Custom Brokerage",
		description: "Customs, documents, taxes - we handle it all when your goods cross borders.",
		button: "Read More",
		link: "/services/customs-brokerage",
	},
	{
		img: ServicesRenewal,
		alt: "ServicesRenewal",
		title: "Renewal of AMO Certificate",
		description: "We assist with AMO Certificate renewal quickly and compliantly.",
		button: "Read More",
		link: "/services/renewal-of-amo-certificate",
	},
	{
		img: ServicesAccreditation,
		alt: "ServicesAccreditation",
		title: "Accreditation of Import License",
		description: "We help new importers secure their import license, register with customs, and manage renewal to stay compliant.",
		button: "Read More",
		link: "/services/accreditation-of-import-license",
	},
];

export default function ServicesPage() {
	return (
		<div>
			<Header2 />
			<main
				style={{
					background: "linear-gradient(to top, var(--secondary-color), var(--primary-color))",
				}}
			>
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

				<section className="p-5 md:p-10 md:mx-20">
					<div className="flex justify-center items-center text-justify my-5">
						<FadeInOnView>
							<p className="text-sm md:text-lg text-[var(--white-color)]">
								At DIGO Traders Incorporated, we provide reliable logistics and customs solutions for businesses of all sizes. From air, sea and land, we ensure smooth, compliant, and cost-effective delivery every step of the way.
							</p>
						</FadeInOnView>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
						{data.map((item) => (
							<FadeInOnView key={item.link} delay={0.2}>
								<div
									className="rounded-2xl overflow-hidden flex flex-col h-full"
									style={{
										background: "linear-gradient(to bottom, var(--primary-accent), var(--primary-color))",
									}}
								>
									<div className="aspect-[4/3] w-full">
										<Image src={item.img} alt={item.alt} className="w-full h-full object-cover" />
									</div>

									<div className="p-10 text-[var(--primary-color)] flex flex-col justify-between flex-1">
										<div>
											<h2 className="text-xl font-bold mb-2 text-[var(--white-color)]">{item.title}</h2>
											<p className="mb-4 text-[var(--white-color)] text-justify">{item.description}</p>
										</div>
										<Link
											href={item.link}
											className="inline-block bg-[var(--white-color)] text-[var(--primary-color)] px-4 py-2 w-full text-center font-bold rounded-full cursor-pointer mt-auto transition-all duration-300 ease-in-out hover:bg-[var(--secondary-color)] hover:text-[var(--white-color)]"
										>
											{item.button}
										</Link>
									</div>
								</div>
							</FadeInOnView>
						))}
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
}
