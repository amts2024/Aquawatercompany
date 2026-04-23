'use client';

// Real clients visible in Advancelife Aqua's customer catalogue
const clients = [
    { name: "BMW", icon: "🚗" },
    { name: "Tata", icon: "🏭" },
    { name: "McDonald's", icon: "🍔" },
    { name: "PepsiCo", icon: "🥤" },
    { name: "Parle", icon: "🍪" },
    { name: "Kajaria", icon: "🏠" },
    { name: "Haldiram's", icon: "🍿" },
    { name: "KFC", icon: "🍗" },
    { name: "ACC Cement", icon: "🏗️" },
    { name: "Audi", icon: "🚘" },
    { name: "Godrej", icon: "🔑" },
    { name: "The Indian Express", icon: "📰" },
    { name: "TVS", icon: "🏍️" },
    { name: "HCL", icon: "💻" },
    { name: "Patanjali", icon: "🌿" },
    { name: "Reliance", icon: "⚡" },
    { name: "Aditya Birla Group", icon: "🌐" },
    { name: "Apollo Hospitals", icon: "🏥" },
    { name: "Indian Oil", icon: "⛽" },
    { name: "Dabur", icon: "🌱" },
    { name: "Parag Dairy", icon: "🥛" },
    { name: "OMAXE", icon: "🏢" },
];

// Duplicate for seamless infinite scroll
const marqueeItems = [...clients, ...clients];

export default function OurAssociation() {
    return (
        <section className="py-14 bg-white overflow-hidden">
            <div className="container mx-auto px-4 mb-10 text-center">
                <p className="text-[#FF6B00] font-semibold text-sm uppercase tracking-widest mb-2">
                    Trusted By
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#001d4a] mb-3">
                    Our Clients &amp; Associates
                </h2>
                <div className="w-14 h-1 bg-[#FF6B00] mx-auto rounded-full mb-4" />
                <p className="text-gray-500 text-sm max-w-xl mx-auto">
                    Advancelife Aqua is proud to serve leading brands across FMCG, automotive,
                    healthcare, hospitality, and industrial sectors across India.
                </p>
            </div>

            {/* ── Marquee Row 1 (left to right) ── */}
            <div className="relative w-full mb-4">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                <div className="flex gap-4 animate-marquee-ltr whitespace-nowrap">
                    {marqueeItems.map((client, i) => (
                        <div
                            key={i}
                            className="inline-flex items-center gap-2.5 bg-white border border-gray-100 shadow-sm rounded-xl px-5 py-3 flex-shrink-0 hover:border-[#FF6B00]/40 hover:shadow-md transition-all duration-200 group"
                        >
                            <span className="text-xl group-hover:scale-110 transition-transform">
                                {client.icon}
                            </span>
                            <span className="text-[#001d4a] font-semibold text-[13px] whitespace-nowrap">
                                {client.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Marquee Row 2 (right to left) ── */}
            <div className="relative w-full">
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                <div className="flex gap-4 animate-marquee-rtl whitespace-nowrap">
                    {[...marqueeItems].reverse().map((client, i) => (
                        <div
                            key={i}
                            className="inline-flex items-center gap-2.5 bg-white border border-gray-100 shadow-sm rounded-xl px-5 py-3 flex-shrink-0 hover:border-[#FF6B00]/40 hover:shadow-md transition-all duration-200 group"
                        >
                            <span className="text-xl group-hover:scale-110 transition-transform">
                                {client.icon}
                            </span>
                            <span className="text-[#001d4a] font-semibold text-[13px] whitespace-nowrap">
                                {client.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Keyframes injected via style tag */}
            <style>{`
                @keyframes marquee-ltr {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes marquee-rtl {
                    0%   { transform: translateX(-50%); }
                    100% { transform: translateX(0); }
                }
                .animate-marquee-ltr {
                    animation: marquee-ltr 35s linear infinite;
                }
                .animate-marquee-rtl {
                    animation: marquee-rtl 35s linear infinite;
                }
                .animate-marquee-ltr:hover,
                .animate-marquee-rtl:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
}