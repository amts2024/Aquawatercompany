"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function LatestInstallation() {
    const images = [
        "/p1.png",
        "/p2.png",
        "/p3.png",
        "/p4.png",
    ];

    return (
        <section className="bg-blue-50 w-full py-16 px-4 md:px-8 lg:px-16">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="flex flex-col justify-center text-left">
                    <h2 className="text-3xl md:text-4xl font-light text-[#142B33] mb-6 tracking-wide relative pb-4">
                        Latest Installation on 2026
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base text-justify">
                        Our total engineering solutions are from building layout to sourcing all equipment for your project. We together with our partners and associates help you size the right model and capacity for your plant, bringing together considerable experience to a single place. A dedicated team of qualified engineers are there to assist you at anytime They ensure your plant runs smoothly and continuously.
                    </p>
                </div>

                {/* Slider */}
                <div className="relative w-full h-[300px] md:h-[400px] shadow-lg border-[6px] border-white overflow-hidden">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={true}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={true}
                        className="w-full h-full latest-installation-swiper"
                    >
                        {images.map((src, index) => (
                            <SwiperSlide key={index}>
                                <div className="relative w-full h-full">
                                    <Image
                                        src={src}
                                        alt={`Installation ${index + 1}`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            <style jsx global>{`
                .latest-installation-swiper .swiper-button-next,
                .latest-installation-swiper .swiper-button-prev {
                    color: white;
                    background: rgba(40, 40, 40, 0.7);
                    width: 35px;
                    height: 35px;
                    border-radius: 50%;
                }
                .latest-installation-swiper .swiper-button-next:after,
                .latest-installation-swiper .swiper-button-prev:after {
                    font-size: 14px;
                    font-weight: bold;
                }
            `}</style>
        </section>
    );
}
