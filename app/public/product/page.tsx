"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductBySlug } from "@/redux/slices/productSlice";
import { RootState, AppDispatch } from "@/redux/store";
import QuickEnquiryPopup from "@/components/QuickEnquiryPopup";

// ─── Sidebar product list ──────────────────────────────────────────────────────
const allProducts: { id: string; label: string }[] = [
    { id: "ro-plant", label: "RO Plant" },
    { id: "automatic-filling-machine", label: "Automatic Filling Machine" },
    { id: "blowing-machine", label: "Blowing Machine" },
    { id: "shrink-machine", label: "Shrink Machine" },
    { id: "labelling-machine", label: "Labelling Machine" },
    { id: "water-softener", label: "Water Softener Plant" },
    { id: "dm-plant", label: "DM Water Plant" },
    { id: "uv-system", label: "UV Sterilization System" },
    { id: "ozonator", label: "Ozonator / Ozone Generator" },
    { id: "etp-plant", label: "ETP Plant" },
];

// ─── Spec badge ────────────────────────────────────────────────────────────────
function SpecBadge({ label }: { label: string }) {
    const [key, val] = label.split(":").map((s) => s.trim());
    return (
        <div className="flex items-start gap-3 bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
            <svg className="w-4 h-4 text-[#FF6B00] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="text-[13.5px] text-[#333] leading-snug">
                {val ? (
                    <><strong className="text-[#001d4a]">{key}:</strong> {val}</>
                ) : (
                    <span className="text-[#001d4a] font-medium">{key}</span>
                )}
            </p>
        </div>
    );
}

// ─── Feature item ──────────────────────────────────────────────────────────────
function FeatureItem({ label }: { label: string }) {
    return (
        <li className="flex items-start gap-2.5">
            <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#001d4a] flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            </span>
            <span className="text-[#444] text-[13.5px] leading-relaxed">{label}</span>
        </li>
    );
}

// ─── Main product content ──────────────────────────────────────────────────────
const ProductContent = () => {
    const params = useSearchParams();
    const id = params.get("id");
    const dispatch = useDispatch<AppDispatch>();
    const { selectedProduct: data, status } = useSelector((state: RootState) => state.product);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    useEffect(() => {
        if (id) {
            dispatch(fetchProductBySlug(id));
        }
    }, [id, dispatch]);

    if (status === 'loading') {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center px-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B00] mb-4"></div>
                <p className="text-gray-500 font-medium">Loading product details...</p>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center px-4">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-bold text-[#001d4a] mb-2">Product Not Found</h2>
                <p className="text-gray-500 mb-6 text-sm">The product you are looking for does not exist or has been removed.</p>
                <Link
                    href="/"
                    className="bg-[#FF6B00] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#e05a00] transition"
                >
                    Back to Home
                </Link>
            </div>
        );
    }

    const handleNext = () => {
        if (data.sliderImages.length > 1)
            setCurrentIndex((prev) => (prev + 1) % data.sliderImages.length);
    };
    const handlePrev = () => {
        if (data.sliderImages.length > 1)
            setCurrentIndex((prev) => (prev - 1 + data.sliderImages.length) % data.sliderImages.length);
    };

    return (
        <div className="w-full bg-white">

            {/* ── HERO BANNER ── */}
            <div className="w-full bg-gradient-to-r from-[#001d4a] via-[#003580] to-[#0050b3] py-14 px-4 md:px-8 relative overflow-hidden">
                <div className="absolute -top-8 -right-8 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />
                <div className="absolute bottom-0 left-1/4 w-32 h-32 rounded-full bg-[#FF6B00]/10 pointer-events-none" />
                <div className="container mx-auto relative z-10">
                    <div className="flex items-center gap-2 text-sm text-blue-300 mb-3">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-white font-medium">{data.title}</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white">{data.title}</h1>
                    <p className="text-blue-200 text-sm mt-2">Advancelife Aqua Pvt. Ltd. — Technology with Purity</p>
                </div>
            </div>

            {/* ── MAIN LAYOUT ── */}
            <div className="container mx-auto px-4 md:px-8 lg:px-16 py-10">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* ── SIDEBAR ── */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="bg-[#001d4a] rounded-xl overflow-hidden sticky top-24">
                            <div className="bg-[#FF6B00] px-5 py-3.5">
                                <h3 className="text-white font-bold text-[13px] uppercase tracking-wider">Our Products</h3>
                            </div>
                            <ul className="py-2">
                                {allProducts.map((p) => (
                                    <li key={p.id}>
                                        <Link
                                            href={`/public/product?id=${p.id}`}
                                            className={`flex items-center gap-2 px-5 py-2.5 text-[13px] transition-colors border-l-3 ${id === p.id
                                                ? "bg-white/10 text-white border-[#FF6B00] font-semibold"
                                                : "text-blue-200 border-transparent hover:bg-white/5 hover:text-white"
                                                }`}
                                        >
                                            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                            </svg>
                                            {p.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            {/* Quick Enquiry CTA */}
                            <div className="px-4 pb-5 pt-2 border-t border-white/10 mt-1">
                                <button
                                    onClick={() => setIsPopupOpen(true)}
                                    className="w-full block text-center bg-[#FF6B00] hover:bg-[#e05a00] text-white text-[13px] font-semibold py-2.5 rounded-lg transition"
                                >
                                    Send Enquiry
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* ── CONTENT ── */}
                    <div className="flex-1 min-w-0">

                        {/* Image Slider */}
                        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-gray-100 shadow">
                            <Image
                                src={data.sliderImages[currentIndex]}
                                alt={data.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 60vw"
                            />
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

                            {/* Slide counter */}
                            <div className="absolute bottom-3 right-4 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full">
                                {currentIndex + 1} / {data.sliderImages.length}
                            </div>

                            {data.sliderImages.length > 1 && (
                                <>
                                    <button
                                        onClick={handlePrev}
                                        aria-label="Previous"
                                        className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/90 hover:bg-white text-[#001d4a] shadow rounded-full w-9 h-9 flex items-center justify-center transition"
                                    >
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                            <path d="M15.5 5.5c-.4 0-.8.2-1.1.5l-6 6c-.3.3-.3.9 0 1.2l6 6c.6.6 1.6.2 1.6-.7V6.7c0-.6-.5-1.2-1.1-1.2z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        aria-label="Next"
                                        className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/90 hover:bg-white text-[#001d4a] shadow rounded-full w-9 h-9 flex items-center justify-center transition"
                                    >
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                            <path d="M8.5 5.5c.4 0 .8.2 1.1.5l6 6c.3.3.3.9 0 1.2l-6 6c-.6.6-1.6.2-1.6-.7V6.7c0-.6.5-1.2 1.1-1.2z" />
                                        </svg>
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Thumbnail strip */}
                        {data.images.length > 1 && (
                            <div className="flex gap-3 mt-3 overflow-x-auto pb-1">
                                {data.images.map((img: string, i: number) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentIndex(i)}
                                        className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition ${currentIndex === i ? "border-[#FF6B00]" : "border-transparent opacity-70 hover:opacity-100"}`}
                                    >
                                        <Image src={img} alt={`thumb-${i}`} width={80} height={64} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Product Title & Description */}
                        <div className="mt-8">
                            <div className="flex items-center gap-3 mb-1">
                                <div className="w-1 h-7 bg-[#FF6B00] rounded-full" />
                                <h2 className="text-2xl md:text-3xl font-bold text-[#001d4a]">{data.title}</h2>
                            </div>
                            <p className="text-gray-600 text-[14.5px] leading-relaxed mt-4">
                                {data.description}
                            </p>
                        </div>

                        {/* Specifications */}
                        {data.points && (
                            <div className="mt-8">
                                <h3 className="text-lg font-bold text-[#001d4a] mb-4 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded bg-[#FF6B00] flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                        </svg>
                                    </span>
                                    Technical Specifications
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {data.points.map((pt: string, i: number) => (
                                        <SpecBadge key={i} label={pt} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Key Features */}
                        {data.keyFeatures && (
                            <div className="mt-8">
                                <h3 className="text-lg font-bold text-[#001d4a] mb-4 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded bg-[#001d4a] flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </span>
                                    Key Features
                                </h3>
                                <div className="bg-gradient-to-br from-[#f8faff] to-[#eef3ff] border border-blue-100 rounded-xl p-6">
                                    <ul className="space-y-3">
                                        {data.keyFeatures.map((feat: string, i: number) => (
                                            <FeatureItem key={i} label={feat} />
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Customization */}
                        {data.Customization && (
                            <div className="mt-8 bg-gradient-to-r from-[#FF6B00]/8 to-[#FF6B00]/4 border border-[#FF6B00]/20 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-[#001d4a] mb-2 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded bg-[#FF6B00] flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                        </svg>
                                    </span>
                                    Customization &amp; Applications
                                </h3>
                                <p className="text-[#444] text-[13.5px] leading-relaxed">
                                    {Array.isArray(data.Customization)
                                        ? data.Customization.join(" ")
                                        : data.Customization}
                                </p>
                            </div>
                        )}

                        {/* CTA Strip */}
                        <div className="mt-10 bg-[#001d4a] rounded-xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div>
                                <p className="text-white font-semibold text-base">Interested in this product?</p>
                                <p className="text-blue-200 text-sm mt-0.5">Get a free quote or technical consultation from our team.</p>
                            </div>
                            <div className="flex gap-3 flex-shrink-0">
                                <button
                                    onClick={() => setIsPopupOpen(true)}
                                    className="bg-[#FF6B00] hover:bg-[#e05a00] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                                >
                                    Get a Quote
                                </button>
                                <a
                                    href="tel:+919999999999"
                                    className="border border-white/30 hover:bg-white/10 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                                >
                                    Call Us
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <QuickEnquiryPopup 
                isOpen={isPopupOpen} 
                onClose={() => setIsPopupOpen(false)} 
                productTitle={data.title} 
            />
        </div>
    );
};

// ─── Page Export ───────────────────────────────────────────────────────────────
export default function ProductPage() {
    return (
        <Suspense
            fallback={
                <div className="flex items-center justify-center py-24 text-gray-400">
                    <svg className="w-6 h-6 animate-spin mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Loading product...
                </div>
            }
        >
            <ProductContent />
        </Suspense>
    );
}
