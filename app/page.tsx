"use client";

import React, { useState } from "react";
import Image from "next/image";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import Header from "@/components/Header";
import HomePageBackground from "@/assets/images/homepage-img.png";
import WhoWeServeSlideshow from "@/components/WhoWeServe";
import Container1Image from "@/assets/images/container1Image.png";
import Container2Image from "@/assets/images/container2Image.png";
import DropDownFAQ from "@/components/DropDownFAQ";
import ServicesSection from "@/components/ServicesSection";
import Airplane from "@/assets/images/airplane-transparent.png";
import { Package, ShieldCheck, Clock, FileText, Check, Phone, Mail, MapPin } from "lucide-react";
import { FaWhatsapp, FaViber } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import FadeInOnView from "@/components/FadeInOnView";
import Footer from "@/components/Footer";

export default function Home() {
	const [loading, setLoading] = useState<boolean>(false);

	const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);

		const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
		const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
		const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

		if (!serviceId || !templateId || !publicKey) {
			toast.error("Email service not configured.");
			setLoading(false);
			return;
		}

		emailjs.sendForm(serviceId, templateId, e.currentTarget as HTMLFormElement, publicKey).then(
			() => {
				toast.success("Message sent successfully!");
				(e.currentTarget as HTMLFormElement).reset();
				setLoading(false);
			},
			(error) => {
				toast.error("❌ Oops! Something went wrong.");
				// eslint-disable-next-line no-console
				console.error(error?.text || error);
				setLoading(false);
			}
		);
	};

	const viberUrl = `viber://add?number=639856318468`;
	const viberDownload = "https://www.viber.com/download/";
	const openAppWithFallback = (appUrl: string, fallbackUrl: string, timeout = 1000) => {
		const start = Date.now();
		// Try opening the app
		// Note: this will only run on the client because of "use client"
		// eslint-disable-next-line no-restricted-globals
		window.location.href = appUrl;

		// After timeout, if still visible, go to fallback
		setTimeout(() => {
			const elapsed = Date.now() - start;
			// @ts-ignore - document.visibilityState exists in browsers
			if (document.visibilityState === "visible" && elapsed < timeout + 500) {
				window.open(fallbackUrl, "_blank");
			}
		}, timeout);
	};

	return (
		<>
			<section
				className="relative w-full h-[80vh] md:h-[80vh] bg-cover bg-center flex flex-col justify-center items-center"
			>
				{/* Background image using next/image fill */}
				<div className="absolute inset-0 -z-10">
					<Image src={HomePageBackground} alt="Homepage background" fill className="object-cover" priority />
				</div>

				<Header />

				{/* Airplane Image */}
				<Image src={Airplane} alt="Airplane" width={200} height={200} className="absolute top-20 left-10 w-[200px] h-auto object-cover z-1" />

				{/* Blue Container Transparent */}
				<div className="flex justify-center items-center flex-grow z-1 px-4 mt-15">
					<div className="flex flex-col text-left rounded-2xl" style={{ background: "rgba(2, 1, 129, 0.7)" }}>
						<div className="p-6">
							<h1 className="text-[var(--white-color)] font-bold text-2xl md:text-4xl max-w-[850]">
								Go Beyond Borders with
								<mark className="bg-transparent text-[var(--primary-color)]"> Digo Traders</mark>
							</h1>
							<p className="text-[var(--white-color)]  text-sm md:text-base md:max-w-xl text-justify pt-4">
								From <mark className="bg-transparent text-[var(--primary-color)]">small packages to large cargo</mark> — Digo Traders ships by Air, Sea and Land to support businesses of every
								size.
							</p>
						</div>

						<div className="w-full pr-[20%]">
							<div className="h-10 w-full rounded-full bg-[linear-gradient(to_right,var(--secondary-color),var(--primary-accent))] flex justify-end items-center px-3">
								<Package size={30} className="text-[var(--white-color)] left-2 sm:left-3" />
							</div>
						</div>
					</div>
				</div>

				{/* Who We Serve Section */}
				<div className="w-full">
					<div
						className="w-full h-[14px]"
						style={{
							background: "linear-gradient(to left, var(--primary-accent), var(--primary-color))",
						}}
					/>

					<WhoWeServeSlideshow />

					<div
						className="w-full h-[14px]"
						style={{
							background: "linear-gradient(to left, var(--primary-accent), var(--primary-color))",
						}}
					/>
				</div>
			</section>

			<ServicesSection />

			<div
				className="w-full h-[23px]"
				style={{
					background: "linear-gradient(to left, var(--primary-accent), var(--primary-color))",
				}}
			/>

			<section>
				<div className="flex flex-col-reverse md:flex-row items-center justify-between md:h-[100vh] bg-white">
					<div className="flex flex-col gap-5 md:gap-5 w-full p-10 md:w-1/2">
						<FadeInOnView>
							<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-left">Why Businesses Choose Us?</h1>
						</FadeInOnView>

						<div>
							<FadeInOnView>
								<h3 className="flex items-center text-xl font-semibold gap-2">
									<ShieldCheck className="text-[var(--primary-color)] w-10 h-10" />
									Safe & Secure Handling
									<Check className="text-[var(--green-color)]  w-10 h-10" />
								</h3>
							</FadeInOnView>

							<FadeInOnView>
								<p className="text-sm md:text-base lg:text-lg">
									We manage all the required paperwork for cargo shipments—including permits, clearances, and customs documents—so you don’t have to worry about compliance.
								</p>
							</FadeInOnView>
						</div>

						<div>
							<FadeInOnView>
								<h3 className="flex items-center text-xl font-semibold gap-2">
									<Clock className="text-[var(--primary-color)] w-10 h-10" />
									On-Time Delivery
									<Check className="text-[var(--green-color)] w-10 h-10" />
								</h3>
							</FadeInOnView>

							<FadeInOnView>
								<p className="text-sm md:text-base lg:text-lg">
									With our expertise, your products gain priority in the import and export process. We streamline applications and approvals, helping you avoid unnecessary delays at ports
									and borders.
								</p>
							</FadeInOnView>
						</div>

						<div>
							<FadeInOnView>
								<h3 className="flex items-center text-xl font-semibold gap-2">
									<FileText className="text-[var(--primary-color)] w-10 h-10" />
									Hassle-Free Documentation
									<Check className="text-[var(--green-color)] w-10 h-10" />
								</h3>
							</FadeInOnView>

							<FadeInOnView>
								<p className="text-sm md:text-base lg:text-lg">
									Once documentation is secured, your shipments can move smoothly across land, sea, or air. We ensure your goods are cleared efficiently, giving you peace of mind throughout
									the logistics journey.
								</p>
							</FadeInOnView>
						</div>
					</div>

					<div className="w-full md:w-1/2 h-[300px] md:h-full overflow-hidden relative">
						<Image src={Container1Image} alt="Shipping container" fill className="object-cover md:rounded-tl-[65%] shadow-md" />
					</div>
				</div>
			</section>

			<section>
				<div
					className="flex flex-col md:flex-row w-full"
					style={{
						background: "linear-gradient(to top, var(--primary-accent), var(--primary-color))",
					}}
				>
					<div className="order-1 md:order-2 flex flex-col gap-4 w-full md:w-1/2 justify-center px-4 py-6">
						<FadeInOnView>
							<h1 className="text-[var(--white-color)] text-4xl md:text-3xl font-bold">📦 How It Works?</h1>
						</FadeInOnView>

						<FadeInOnView delay={0.1}>
							<DropDownFAQ />
						</FadeInOnView>
					</div>

					<div className="order-2 flex md:order-1 w-full md:w-1/2 md:rounded-tr-[70%] aspect-video md:aspect-auto overflow-hidden relative">
						<Image src={Container2Image} alt="Container2Image" fill className="w-full object-cover" />
					</div>
				</div>
			</section>

			<section className="flex justify-center items-center" style={{ background: "linear-gradient(to top, var(--secondary-color), var(--secondary-accent), black)" }}>
				<div className=" flex flex-col p-10 items-center ">
					<FadeInOnView>
						<h1 className="text-[var(--primary-color)] text-xl md:text-3xl font-bold  text-center pb-5 ">All Set to Ship? Let's Get Moving!</h1>
					</FadeInOnView>

					<FadeInOnView delay={0.2}>
						<div className="max-w-[1024px] flex flex-col  md:flex-row justify-center gap-5">
							<div className=" flex flex-col max-w-[450px] justify-center md:w-1/2 p-6 bg-[var(--secondary-accent)] shadow-md rounded-lg border-2 border-[var(--primary-color)]">
								<div>
									<p className="text-left text-[var(--gray-color)] text-sm md:text-lg">Have a question?</p>
									<h1 className="text-[var(--primary-color)] md:text-2xl text-xl font-bold mb-6 text-left">Send us a message</h1>
								</div>
								<form onSubmit={sendEmail} className="flex flex-col justify-between ">
									<div className="mt-2">
										<label className=" text-sm md:text-sm font-normal text-[var(--white-color)] mb-1">Name</label>
										<input type="text" placeholder="e.g John Doe" name="name" required className="w-full p-2 md:placeholder:text-xs placeholder:text-xs text-xs md:text-xs border border-[var(--gray-color)] rounded-md bg-[var(--white-color)] placeholder-[var(--gray-color)] focus:outline" />
									</div>

									<div className="mt-2">
										<label className=" text-sm md:text-sm font-normal text-[var(--white-color)] mb-1">Email</label>
										<input type="email" placeholder="e.g your-email@gmail.com" name="email" required className="w-full p-2 md:placeholder:text-xs placeholder:text-xs text-xs md:text-xs border border-[var(--gray-color)] rounded-md bg-[var(--white-color)] placeholder-[var(--gray-color)] focus:outline" />
									</div>

									<div className="mt-2">
										<label className="text-sm md:text-sm font-normal text-[var(--white-color)] mb-1">Subject</label>
										<input type="text" placeholder="Title" name="subject" required className="w-full p-2 md:placeholder:text-xs placeholder:text-xs text-xs md:text-xs border border-[var(--gray-color)] rounded-md bg-[var(--white-color)] placeholder-[var(--gray-color)] focus:outline" />
									</div>

									<div className="mt-2">
										<label className="block text-sm md:text-sm font-normal text-[var(--white-color)] mb-1">Message</label>
										<textarea placeholder="Type here..." name="message" rows={4} required className="w-full p-2 md:placeholder:text-xs placeholder:text-xs text-xs md:text-xs border border-[var(--gray-color)] rounded-md bg-[var(--white-color)] placeholder-[var(--gray-color)] focus:outline" />
									</div>

									<button type="submit" className="mt-5 w-full text-[var(--white-color)] placeholder:text-sm text-sm font-bold py-2 px-4 rounded-full transition cursor-pointer" style={{ background: "linear-gradient(to right, var(--primary-color), var(--primary-accent))" }}>
										{loading ? "Sending..." : "Send Now"}
									</button>
								</form>
							</div>

							<div className="w-full md:w-1/2 max-w-[450px] h-full  ">
								<div className="flex flex-col  h-full justify-between ">
									<p className="text-[var(--white-color)] text-justify md:text-sm leading-5 font-light text-sm">
										Whether you're ready to ship by air, sea and land – or just have questions – we're here for you. Fill out the form to send us a quick message, or reach us directly via call, email, or visit. Our team is ready to assist you with everything from documents to deliveries.
									</p>
									<div className="text-[var(--white-color)] w-full py-5  ">
										<div className="md:flex-col flex flex-row w-full gap-3">
											<div className="flex items-center gap-3">
												<Phone size={24} />
												<div>
													<h1 className="font-semibold text-sm leading-3">Phone Number</h1>
													<p className="text-[var(--primary-color)] text-sm">0985-631-8468</p>
												</div>
											</div>

											<div className="flex flex-row items-center gap-3">
												<Phone size={24} />
												<div>
													<h1 className="font-semibold text-sm leading-3">Landline</h1>
													<p className="text-[var(--primary-color)] text-sm">(02) 835 67892</p>
												</div>
											</div>
										</div>
										<div className="flex  mt-3">
											<div className="flex flex-row  mt-2 items-center justify-center space-x-3">
												<div className="flex flex-row items-center space-x-1 ">
													<a href="https://wa.me/639856318468" target="_blank" rel="noopener noreferrer" className="text-white text-2xl hover:scale-110 transition-transform">
														<FaWhatsapp size={26} />
													</a>
													<a href="https://wa.me/639856318468" target="_blank" rel="noopener noreferrer" className=" hover:underline">
														0985-631-8468
													</a>
												</div>

												<button onClick={() => openAppWithFallback(viberUrl, viberDownload)} className="flex-col">
													<div className="flex-row flex space-x-3  items-center ">
														<FaViber size={26} />
														<div className=" hover:underline">0985-631-8468</div>
													</div>
												</button>
											</div>
										</div>
										<div className=" flex flex-row items-center mt-3 gap-3">
											<Mail size={24} />
											<div>
												<h1 className="font-semibol text-sm leading-3">Email Address</h1>
												<p className="text-[var(--primary-color)] text-sm">support@digotraders.com</p>
											</div>
										</div>

										<div className="flex flex-row items-center mt-3 gap-3">
											<MapPin size={24} />
											<div>
												<h1 className="font-semibold text-sm leading-3">Our Office</h1>
												<p className="text-[var(--primary-color)] text-sm">2442 Park Avenue, Torres Bldg. Pasay City</p>
											</div>
										</div>
									</div>

									<div className="rounded-md overflow-hidden shadow-lg aspect-video">
										<iframe
											src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1577.5234151597342!2d120.99474555901314!3d14.545067814876413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c95d7c9174a5%3A0xc24e91e84e95800c!2sTorres%20BuildingCFSI!5e0!3m2!1sen!2sph!4v1753098396660!5m2!1sen!2sph"
											width="100%"
											height="300"
											style={{ border: 0 }}
											allowFullScreen
											loading="lazy"
											referrerPolicy="no-referrer-when-downgrade"
										/>
									</div>
								</div>
							</div>
						</div>
					</FadeInOnView>
				</div>
			</section>
			<ToastContainer />
			<Footer />
		</>
	);
};