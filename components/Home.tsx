"use client";

import Link from "next/link";
import { JSX, useState } from "react";

import Slider from "@/components/Slider"; // ✅ FIXED
import OurProduct from "@/components/OurProduct";
import TestimonialCarousel from "@/components/Testmoninal"; // ✅ FIXED
//import CertificatesSlider from "@/components/CertificatesSlider";
import OurAssociation from "@/components/OurAssociation";
import LatestInstallation from "@/components/LatestInstallation";
import OurServices from "@/components/OurServices";
import QuickEnquiryPopup from "@/components/QuickEnquiryPopup";

export default function HomePage(): JSX.Element {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    return (
        <>
            {/* ✅ Top Slider */}
            <Slider onEnquiry={() => setIsPopupOpen(true)} />

            {/* ✅ Video + Content Section */}
            <section className="py-10 px-4  bg-blue-70 sm:px-6 lg:px-8 bg-white">
                <div className="container mx-auto bg-blue-50  grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch min-h-[300px]">

                    {/* 🔥 LEFT SIDE VIDEO */}
                    <div className="relative w-full rounded-2xl overflow-hidden shadow-lg aspect-video">
                        <video
                            src="/home.mp4"   // ✅ put file in /public/home.mp4
                            autoPlay
                            muted
                            loop
                            controls
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div>
                        <h2 className="text-3xl  font-bold mb-4">
                            Why Choose Us?
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            At Advance Life Aqua Pvt. Ltd., we specialize in the manufacturing and installation of high-performance water treatment systems.
                            Our plants are trusted across industries, institutions, and commercial projects — from large swimming pools to industrial water purification units.

                            <br /><br />

                            Using cutting-edge RO, UV, and UF technologies, we ensure maximum efficiency, durability, and reliability.

                            <br /><br />

                            <strong>✔ High Capacity:</strong> Thousands of liters daily<br />
                            <strong>✔ Reliable Operation:</strong> Advanced automation<br />
                            <strong>✔ Eco-Smart Technology:</strong> Better water recovery
                        </p>

                        <Link
                            href="/public/project"
                            className="inline-block mt-6 bg-yellow-400 px-6 py-2 rounded hover:bg-yellow-500 transition"
                        >
                            Explore More
                        </Link>
                    </div>
                </div>
            </section>

            {/* ✅ Other Sections */}
            <OurProduct />
            <OurServices />
            <LatestInstallation />
            <TestimonialCarousel />



            <OurAssociation />

            <QuickEnquiryPopup 
                isOpen={isPopupOpen} 
                onClose={() => setIsPopupOpen(false)} 
                productTitle="General Inquiry"
            />
        </>
    );
}