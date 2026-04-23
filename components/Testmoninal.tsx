"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";
import Image from "next/image";

const testimonials = [
  {
    name: "shivam",
    text: "Experts in the stainless industry, Advance Life Aqua has consistently delivered on time-sensitive, challenging-to-machine parts.",
    image: "/avtar.png",
  },
  {
    name: "preeti",
    text: "The excellence of the company goods and services had us extremely delighted.",
    image: "/avtar.png",
  },
  {
    name: "manish",
    text: "Doing business with Advance Life Aqua was enjoyable.",
    image: "/avtar.png",
  },
  {
    name: "juhi",
    text: "Advance Life Aqua has been a valuable supplier to our business.",
    image: "/avtar.png",
  },
];

export default function TestimonialCarousel() {
  return (
    <section className="bg-gray-50">
      <div className="container mx-auto py-10 sm:py-14 px-4 text-center">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#214842] mb-3">
          Why believe in us?
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-8 sm:mb-12 max-w-2xl mx-auto">
          We believe in delivering exceptional customer service and satisfaction.
        </p>

        {/* Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white rounded-2xl border border-gray-200 px-5 py-8 flex flex-col items-center text-center shadow hover:shadow-lg transition h-full">

                {/* Avatar */}
                <Image
                  src={t.image}
                  alt={t.name}
                  width={70}
                  height={70}
                  className="rounded-full mb-4"
                />

                {/* Stars */}
                <div className="text-yellow-500 text-lg mb-3">
                  {"★".repeat(5)}
                </div>

                {/* Text */}
                <p className="text-[#214842] text-sm sm:text-base mb-4 line-clamp-3">
                  "{t.text}"
                </p>

                {/* Name */}
                <p className="text-xs sm:text-sm font-semibold text-[#214842]">
                  {t.name}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>


      </div>

      {/* Pagination Styling */}
      <style jsx global>{`
        .swiper-pagination {
          bottom: 0px !important;
        }
        .swiper-pagination-bullet {
          background-color: #214842;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background-color: #efc368;
          opacity: 1;
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}