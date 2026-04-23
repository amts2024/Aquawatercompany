"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { MessageSquare, Phone } from "lucide-react";

import "swiper/css";

const slides = [
    { video: "/s2.mp4" },
    { video: "/home.mp4" },
];

interface SliderProps {
    onEnquiry?: () => void;
}

export default function Slider({ onEnquiry }: SliderProps) {
    return (
        <div className="w-full relative">

            <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                slidesPerView={1}
                className="w-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="w-full h-[70vh] md:h-[85vh] overflow-hidden relative">

                            {/* ✅ Only Video */}
                            <video
                                src={slide.video}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                            />

                            {/* Overlay Content */}
                            <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-center px-4">
                                <h2 className="text-white text-3xl md:text-5xl font-black mb-6 drop-shadow-lg uppercase tracking-tight">
                                    Pure Water <span className="text-yellow-400">Better Life</span>
                                </h2>
                                <p className="text-white/90 text-sm md:text-lg max-w-2xl mb-8 drop-shadow-md font-medium">
                                    Quality machine for your business. Reliable performance, maximum efficiency.
                                </p>
                                
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button 
                                        onClick={onEnquiry}
                                        className="bg-[#FF6B00] hover:bg-[#e05a00] text-white px-8 py-3.5 rounded-2xl font-bold shadow-xl shadow-[#FF6B00]/20 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                                    >
                                        <MessageSquare size={20} />
                                        Inquiry Now
                                    </button>
                                    <div className="flex flex-col gap-1">
                                        <div className="flex gap-4">
                                            <a href="tel:+917317557777" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-3.5 rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center gap-2">
                                                <Phone size={18} className="text-yellow-400" />
                                                7317557777
                                            </a>
                                            <a href="tel:+919307911056" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-3.5 rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center gap-2">
                                                <Phone size={18} className="text-yellow-400" />
                                                9307911056
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
}