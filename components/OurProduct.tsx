"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/redux/slices/productSlice";
import { RootState, AppDispatch } from "@/redux/store";

export default function OurProduct() {
  const dispatch = useDispatch<AppDispatch>();
  const { items: productsList, status } = useSelector((state: RootState) => state.product);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Use DB products if available, otherwise fallback to help the dev see something
  const displayProducts = productsList.length > 0 ? productsList : [
    {
      images: ["/product/p3.jpeg"],
      title: "RO Plant",
      description: "25 LPH – 1,00,000 LPH",
      slug: "ro-plant",
    },
    {
      images: ["/product/p6.jpeg"],
      title: "Water Softener",
      description: "Ion Exchange Technology",
      slug: "water-softener",
    },
    {
      images: ["/product/p8.jpeg"],
      title: "DM Water Plant",
      description: "Zero TDS Output",
      slug: "dm-plant",
    },
    {
        images: ["/product/p10.jpeg"],
        title: "UV Sterilizer",
        description: "99.99% Disinfection",
        slug: "uv-system",
    },
    {
        images: ["/product/p12.jpeg"],
        title: "Filling Machine",
        description: "1,00,000 LPH",
        slug: "automatic-filling-machine",
    }
  ];
  return (
    <section className="bg-white py-16 px-4 overflow-hidden">
      <div className="container mx-auto">

        {/* ── Section Header ── */}
        <div className="text-center mb-12">
          <p className="text-[#FF6B00] font-semibold text-sm uppercase tracking-widest mb-2">
            What We Manufacture
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#001d4a] mb-3">
            Our Products
          </h2>
          <div className="w-14 h-1 bg-[#FF6B00] mx-auto rounded-full mb-4" />
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto">
            From compact domestic RO systems to large-scale industrial water treatment
            plants — engineered for reliability and purity.
          </p>
        </div>

        {/* ── Swiper Carousel ── */}
        <div className="relative">
            {status === 'loading' ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
              </div>
            ) : (
              <Swiper
                modules={[Pagination, Autoplay, Navigation]}
                pagination={{
                  clickable: true,
                  el: "#product-pagination",
                }}
                navigation={{
                  nextEl: "#prod-next",
                  prevEl: "#prod-prev",
                }}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                loop={true}
                spaceBetween={16}
                breakpoints={{
                  320: { slidesPerView: 2, spaceBetween: 10 },
                  640: { slidesPerView: 3, spaceBetween: 14 },
                  768: { slidesPerView: 3, spaceBetween: 16 },
                  1024: { slidesPerView: 4, spaceBetween: 16 },
                  1280: { slidesPerView: 5, spaceBetween: 16 },
                }}
                className="pb-12"
              >
            {displayProducts.map((product, index) => (
              <SwiperSlide key={index}>
                <Link
                  href={`/public/product?id=${product.slug}`}
                  aria-label={`View ${product.title}`}
                  className="group block"
                >
                  {/* Card */}
                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow hover:shadow-xl transition-shadow duration-300 bg-gray-100">

                    {/* Image */}
                    <Image
                      src={product.images && product.images[0] ? product.images[0] : "/placeholder.png"}
                      alt={product.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-108"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001d4a]/90 via-[#001d4a]/20 to-transparent" />

                    {/* Orange top accent line on hover */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF6B00] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl" />

                    {/* Text overlay */}
                    <div className="absolute bottom-0 left-0 right-0 px-3 py-4">
                      <p className="text-white font-bold text-[13px] sm:text-[14px] leading-tight">
                        {product.title}
                      </p>
                      <p className="text-orange-300 text-[11px] mt-0.5 leading-tight line-clamp-1">
                        {product.description || product.subtitle}
                      </p>

                      {/* Arrow */}
                      <div className="mt-2 flex items-center gap-1 text-white/70 group-hover:text-[#FF6B00] transition-colors text-[11px] font-medium">
                        <span>View Details</span>
                        <svg className="w-3 h-3 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

          {/* Custom Prev / Next buttons */}
          <button
            id="prod-prev"
            className="absolute left-0 top-1/2 -translate-y-7 -translate-x-3 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 shadow flex items-center justify-center text-[#001d4a] hover:bg-[#FF6B00] hover:text-white hover:border-[#FF6B00] transition hidden md:flex"
            aria-label="Previous"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            id="prod-next"
            className="absolute right-0 top-1/2 -translate-y-7 translate-x-3 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 shadow flex items-center justify-center text-[#001d4a] hover:bg-[#FF6B00] hover:text-white hover:border-[#FF6B00] transition hidden md:flex"
            aria-label="Next"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Custom Pagination */}
        <div
          id="product-pagination"
          className="flex justify-center gap-2 mt-1 mb-8 [&_.swiper-pagination-bullet]:w-2 [&_.swiper-pagination-bullet]:h-2 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-gray-300 [&_.swiper-pagination-bullet-active]:bg-[#FF6B00] [&_.swiper-pagination-bullet-active]:w-6 [&_.swiper-pagination-bullet]:transition-all"
        />

        {/* ── CTA ── */}
        <div className="text-center mt-2">
          <Link
            href="/public/Catalogue"
            className="inline-flex items-center gap-2 bg-[#001d4a] hover:bg-[#003580] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg transition duration-200 group"
          >
            View All Products
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
