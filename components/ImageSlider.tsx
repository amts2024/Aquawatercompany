'use client';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';

type ImageSliderProps = {
    images: { src: string; label?: string }[];
};

export default function ImageSlider({ images }: ImageSliderProps) {
    return (
        <div className="w-full py-10 mt-5">
            <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 2500, disableOnInteraction: false }}
                loop={true}
                spaceBetween={20}
                breakpoints={{
                    320: { slidesPerView: 2 },
                    640: { slidesPerView: 3 },
                    1024: { slidesPerView: 5 },
                }}
            >
                {images.map((img, index) => (
                    <SwiperSlide key={index}>
                        <div className="flex flex-col items-center">
                            <div className="w-32 h-32 relative">
                                <Image
                                    src={img.src}
                                    alt={img.label || `Slide ${index}`}
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded-full border border-gray-300 shadow"
                                />
                            </div>
                            {img.label && (
                                <p className="text-sm mt-2 text-center">{img.label}</p>
                            )}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}