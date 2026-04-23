"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSpareParts } from "@/redux/slices/sparePartSlice";
import { RootState, AppDispatch } from "@/redux/store";
import Link from "next/link";
import { JSX } from "react";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SparePartsPage(): JSX.Element {
    const dispatch = useDispatch<AppDispatch>();
    const { items: spareParts, status, error } = useSelector((state: RootState) => state.sparePart);

    useEffect(() => {
        dispatch(fetchSpareParts());
    }, [dispatch]);

    const completeSystems = [
        { icon: "🏭", name: "ISO Plant" },
        { icon: "🧊", name: "Softener Plant" },
        { icon: "🌱", name: "DM Plant" },
        { icon: "⚡", name: "ETP/STP Plant" }
    ];

    if (status === 'failed') {
        return (
            <div className="w-full min-h-screen flex items-center justify-center p-6 bg-white">
                <div className="text-center space-y-4 max-w-md">
                    <div className="text-6xl text-red-500">⚠️</div>
                    <h2 className="text-2xl font-bold text-[#001d4a]">Connection Error</h2>
                    <p className="text-gray-500">We couldn't reach our parts inventory server. Please try refreshing or contact support.</p>
                    <button
                        onClick={() => dispatch(fetchSpareParts())}
                        className="bg-[#FF6B00] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#e05a00] transition-colors"
                    >
                        Retry Connection
                    </button>
                </div>
            </div>
        );
    }
    return (
        <div className="w-full bg-white">

            {/* ── HERO ── */}
            <div className="relative w-full bg-gradient-to-r from-[#001d4a] via-[#003580] to-[#0050b3] py-20 px-4 md:px-8 overflow-hidden">
                {/* decorative circles */}
                <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full bg-[#FF6B00]/10 pointer-events-none" />

                <div className="container mx-auto relative z-10">
                    <p className="text-[#FF6B00] text-sm font-semibold uppercase tracking-widest mb-2">
                        Advancelife Aqua Pvt. Ltd.
                    </p>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Spare Parts & Components
                    </h1>
                    <p className="text-blue-200 text-base md:text-lg max-w-2xl leading-relaxed">
                        Genuine spare parts, chemicals, and accessories for all water purification
                        systems, beverage plants, and packaging machinery — available from stock.
                    </p>

                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 mt-6 text-sm text-blue-300">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-white font-medium">Spare Parts</span>
                    </div>
                </div>
            </div>

            {/* ── INTRO BANNER ── */}
            <div className="bg-[#FF6B00]/8 border-l-4 border-[#FF6B00]">
                <div className="container mx-auto px-4 md:px-8 lg:px-16 py-6">
                    <p className="text-[#333] text-sm md:text-base leading-relaxed">
                        <strong className="text-[#FF6B00]">25+ years</strong> of expertise means we keep your systems running without downtime.
                        Our spare parts division stocks <strong>genuine components</strong> for RO plants, filling lines,
                        ozonators, ETP/STP plants, and more — backed by our in-house technical team for prompt support.
                    </p>
                </div>
            </div>

            {/* ── SPARE PARTS GRID ── */}
            <div className="container mx-auto px-4 md:px-8 lg:px-16 py-14">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#001d4a] mb-3">
                        Our Spare Parts Inventory
                    </h2>
                    <div className="w-16 h-1 bg-[#FF6B00] mx-auto rounded-full" />
                    <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm">
                        Sourced from top manufacturers and tested for compatibility with all major system brands.
                    </p>
                </div>

                {status === 'loading' ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B00]"></div>
                        <p className="text-gray-500 font-medium animate-pulse">Fetching inventory...</p>
                    </div>
                ) : spareParts.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                        <div className="text-5xl mb-4">🔧</div>
                        <h3 className="text-xl font-bold text-[#001d4a]">Inventory Sync in Progress</h3>
                        <p className="text-gray-500 mt-2">We are currently updating our online spare parts registry. Please check back shortly.</p>
                        <Link href="/public/contact" className="inline-block mt-6 text-[#FF6B00] font-bold hover:underline">
                            Request Part List via WhatsApp →
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
                        {spareParts.map((cat: any) => (
                            <div
                                key={cat._id || cat.category}
                                className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 bg-white"
                            >
                                {/* Card Header */}
                                <div className="bg-gradient-to-r from-[#001d4a] to-[#003580] px-5 py-4 flex items-center gap-3">
                                    <span className="text-2xl">{cat.icon || "⚙️"}</span>
                                    <h3 className="text-white font-bold text-[15px] leading-snug">{cat.category}</h3>
                                </div>

                                {/* Items */}
                                <ul className="divide-y divide-gray-50">
                                    {cat.items.map((item: any, idx: number) => (
                                        <li key={item._id || `${cat.category}-${idx}`} className="px-5 py-4 h-full hover:bg-orange-50/40 transition-colors">
                                            <div className="flex items-start gap-4">
                                                {item.image ? (
                                                    <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50 flex items-center justify-center">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                                                        />
                                                    </div>
                                                ) : (
                                                    <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-lg bg-[#FF6B00]/10 flex items-center justify-center">
                                                        <svg className="w-3 h-3 text-[#FF6B00]" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                                                        </svg>
                                                    </span>
                                                )}
                                                <div className="min-w-0">
                                                    <p className="text-[#222] font-bold text-[14px] leading-tight mb-1">{item.name}</p>
                                                    <p className="text-gray-500 text-[12px] leading-relaxed line-clamp-2 md:line-clamp-none">{item.desc}</p>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── COMPLETE SYSTEMS SECTION ── */}
            <div className="bg-gray-50 border-t border-gray-100 py-14">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#001d4a] mb-3">
                            Complete Systems &amp; Plants
                        </h2>
                        <div className="w-16 h-1 bg-[#FF6B00] mx-auto rounded-full" />
                        <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm">
                            Besides individual spares, we supply and service complete turnkey plant systems.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {completeSystems.map((sys) => (
                            <div
                                key={sys.name}
                                className="bg-white border border-gray-100 rounded-xl px-4 py-5 flex flex-col items-center text-center gap-2 shadow-sm hover:shadow-md hover:border-[#FF6B00]/30 transition-all duration-200 group"
                            >
                                <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
                                    {sys.icon}
                                </span>
                                <p className="text-[#001d4a] font-semibold text-[13px] leading-snug">
                                    {sys.name}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── WHY CHOOSE US ── */}
            <div className="container mx-auto px-4 md:px-8 lg:px-16 py-14">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            icon: "🚚",
                            title: "Fast Dispatch",
                            desc: "Most spare parts dispatched within 24–48 hours from our warehouse via courier.",
                        },
                        {
                            icon: "🛡️",
                            title: "Genuine Quality",
                            desc: "All parts are sourced from verified manufacturers and quality-tested before dispatch.",
                        },
                        {
                            icon: "🔧",
                            title: "Expert Support",
                            desc: "Our technical team helps you identify the right part and provides installation guidance.",
                        },
                    ].map((feature) => (
                        <div
                            key={feature.title}
                            className="flex items-start gap-4 p-6 rounded-xl border border-gray-100 bg-white shadow-sm"
                        >
                            <span className="text-3xl flex-shrink-0">{feature.icon}</span>
                            <div>
                                <h4 className="font-bold text-[#001d4a] text-[15px] mb-1">{feature.title}</h4>
                                <p className="text-gray-500 text-[13.5px] leading-relaxed">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── CTA BANNER ── */}
            <div className="bg-gradient-to-r from-[#FF6B00] to-[#e05a00] py-12 px-4">
                <div className="container mx-auto text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        Need a Specific Part?
                    </h2>
                    <p className="text-orange-100 text-sm md:text-base mb-7 max-w-lg mx-auto">
                        Can&apos;t find what you&apos;re looking for? Contact us with the part name or model number
                        and our team will source it for you.
                    </p>

                    <Link
                        href="/public/contact"
                        className="inline-block bg-white text-[#FF6B00] font-bold px-8 py-3.5 rounded-lg hover:bg-orange-50 transition-colors shadow-lg text-sm"
                    >
                        Send an Enquiry
                    </Link>
                </div>
            </div>

        </div>
    );
}
