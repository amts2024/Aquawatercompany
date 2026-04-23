"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/redux/slices/productSlice";
import { RootState, AppDispatch } from "@/redux/store";
import Image from "next/image";
import Link from "next/link";

export default function CataloguePage() {
    const dispatch = useDispatch<AppDispatch>();
    const { items: dbProducts, status } = useSelector((state: RootState) => state.product);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const products = Array.isArray(dbProducts) && dbProducts.length > 0 ? dbProducts : [];
    return (
        <div className="w-full bg-white">

            {/* ── HERO ── */}
            <div className="relative w-full bg-gradient-to-r from-[#001d4a] via-[#003580] to-[#0050b3] py-16 px-4 md:px-8 overflow-hidden">
                <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full bg-[#FF6B00]/10 pointer-events-none" />
                <div className="container mx-auto relative z-10">
                    <p className="text-[#FF6B00] text-sm font-semibold uppercase tracking-widest mb-2">
                        Advancelife Aqua Pvt. Ltd.
                    </p>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">
                        Our Product Catalogue
                    </h1>
                    <p className="text-blue-200 text-sm md:text-base max-w-xl leading-relaxed">
                        Complete water purification systems, beverage plant machinery, and
                        industrial treatment solutions — manufactured with precision since 1994.
                    </p>
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 mt-5 text-sm text-blue-300">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-white font-medium">Catalogue</span>
                    </div>
                </div>
            </div>

            {/* ── STATS STRIP ── */}
            <div className="bg-[#FF6B00]">
                <div className="container mx-auto px-4 md:px-8 py-3 flex flex-wrap items-center justify-center gap-6 md:gap-12">
                    {[
                        { num: "25+", label: "Years of Experience" },
                        { num: "500+", label: "Plants Installed" },
                        { num: "1,00,000 LPH", label: "Max Capacity" },
                        { num: "Pan India", label: "Service Network" },
                    ].map((s) => (
                        <div key={s.label} className="flex items-center gap-2 text-white">
                            <span className="font-bold text-lg md:text-xl">{s.num}</span>
                            <span className="text-orange-100 text-xs md:text-sm">{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── PRODUCTS ── */}
            <div className="container mx-auto px-4 md:px-8 lg:px-12 py-14">
                {/* Section header */}
                <div className="mb-10 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#001d4a]">
                        Water Treatment &amp; Beverage Solutions
                    </h2>
                    <div className="w-16 h-1 bg-[#FF6B00] mx-auto mt-3 rounded-full" />
                    <p className="text-gray-500 text-sm mt-4 max-w-xl mx-auto">
                        Click any product to view detailed specifications, key features, and customization options.
                    </p>
                </div>

                {status === 'loading' ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B00]"></div>
                        <p className="text-gray-500 font-medium animate-pulse">Loading Collection...</p>
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                        <div className="text-5xl mb-4">📦</div>
                        <h3 className="text-xl font-bold text-[#001d4a]">Catalogue Under Maintenance</h3>
                        <p className="text-gray-500 mt-2">We are currently migrating our full product line to this new digital catalogue.</p>
                        <Link href="/public/contact" className="inline-block mt-6 bg-[#001d4a] text-white font-bold px-8 py-3 rounded-full hover:bg-[#003580] transition">
                            Request Price List
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {products.map((item: any, index) => (
                            <Link
                                key={item._id || index}
                                href={`/public/product?id=${item.slug}`}
                                className="group relative w-full rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-gray-100 aspect-[4/3] block"
                            >
                                {/* Product image */}
                                <Image
                                    src={item.images && item.images[0] ? item.images[0] : "/placeholder.png"}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                                {/* Dark gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                {/* Tag badge */}
                                <div className="absolute top-3 left-3">
                                    <span className="bg-[#FF6B00] text-white text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide">
                                        {item.points && item.points[0] ? item.points[0] : "Quality Control"}
                                    </span>
                                </div>

                                {/* Title + arrow */}
                                <div className="absolute bottom-0 left-0 right-0 px-4 py-4 flex items-end justify-between gap-2">
                                    <p className="text-white font-semibold text-[14px] leading-snug">
                                        {item.title}
                                    </p>
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/15 border border-white/30 flex items-center justify-center group-hover:bg-[#FF6B00] group-hover:border-[#FF6B00] transition-colors">
                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </span>
                                </div>
                            </Link>
                        ))}

                        {/* ── ENQUIRY CARD ── */}
                        <div className="group relative w-full rounded-xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[#001d4a] to-[#003580] flex flex-col items-center justify-center text-center px-5 shadow-sm hover:shadow-lg transition-shadow duration-300">
                            <div className="w-14 h-14 rounded-full bg-[#FF6B00]/20 flex items-center justify-center mb-4 group-hover:bg-[#FF6B00]/40 transition-colors">
                                <svg className="w-7 h-7 text-[#FF6B00]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <p className="text-white font-bold text-base mb-1">Custom Requirement?</p>
                            <p className="text-blue-200 text-xs leading-relaxed mb-4">
                                Tell us your water quality &amp; capacity needs — we will design the right solution for you.
                            </p>
                            <Link
                                href="/public/contact"
                                className="bg-[#FF6B00] hover:bg-[#e05a00] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition"
                            >
                                Send Enquiry
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            {/* ── WHY CHOOSE US ── */}
            <div className="bg-gray-50 border-t border-gray-100 py-14">
                <div className="container mx-auto px-4 md:px-8 lg:px-12">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl font-bold text-[#001d4a]">Why Choose Advancelife Aqua?</h2>
                        <div className="w-12 h-1 bg-[#FF6B00] mx-auto mt-3 rounded-full" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {[
                            { icon: "🏭", title: "In-House Manufacturing", desc: "Complete fabrication in our own ISO-compliant facility" },
                            { icon: "🛠️", title: "Turnkey Projects", desc: "Civil, mechanical & electrical — all under one roof" },
                            { icon: "🔬", title: "Water Testing Lab", desc: "On-site water analysis before system design" },
                            { icon: "📞", title: "After-Sales Support", desc: "AMC, spare parts & technical assistance nationwide" },
                        ].map((f) => (
                            <div key={f.title} className="bg-white border border-gray-100 rounded-xl p-5 text-center shadow-sm">
                                <span className="text-3xl">{f.icon}</span>
                                <p className="font-bold text-[#001d4a] text-sm mt-3 mb-1">{f.title}</p>
                                <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── CTA BANNER ── */}
            <div className="bg-gradient-to-r from-[#FF6B00] to-[#e05a00] py-12 px-4 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Ready to Start Your Project?
                </h2>
                <p className="text-orange-100 text-sm mb-6 max-w-md mx-auto">
                    Get a free site survey and quotation from Advancelife Aqua&apos;s engineering team.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                    <Link
                        href="/public/contact"
                        className="bg-white text-[#FF6B00] font-bold px-7 py-3 rounded-lg hover:bg-orange-50 transition text-sm shadow"
                    >
                        Get a Free Quote
                    </Link>
                    <a
                        href="tel:+919999999999"
                        className="border-2 border-white text-white font-bold px-7 py-3 rounded-lg hover:bg-white/10 transition text-sm"
                    >
                        Call Now
                    </a>
                </div>
            </div>

        </div>
    );
}