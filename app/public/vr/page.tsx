"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Recycle,
  Clock,
  ArrowRight,
  Phone,
  MessageCircle,
  Award,
  Zap
} from "lucide-react";

export default function VRBeveragesPage() {

  const galleryImages = [
    "/pani.png",
    "/pani2.png",
    "/pani3.png",
    "/pani4.png",
    "/pani5.png",
    "/pani6.png",
  ];

  return (
    <div className="min-h-screen bg-[#000a1a] text-white selection:bg-orange-500 selection:text-white overflow-x-hidden">

      {/* --- PREMIUM HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* GIF Background with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/gif4.gif"
            alt="Water Flow"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#000a1a]" />
        </div>

        <div className="relative z-10 max-w-5xl px-6 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full border border-orange-500/30 text-xs font-bold uppercase tracking-widest mb-6 inline-block">
              Premium Packaged Drinking Water
            </span>
            <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter text-white mb-6">
              VR <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">BEVERAGES</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
              Experience the absolute purity of water processed through advanced multi-stage filtration for ultimate health and hydration.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <a
              href="https://wa.me/917317557777"
              className="group bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all hover:scale-105 hover:rotate-1 active:scale-95 shadow-2xl shadow-green-500/20"
            >
              WHATSAPP <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
            </a>

            <a
              href="tel:7317557777"
              className="group bg-white text-black px-10 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all hover:scale-105 hover:-rotate-1 active:scale-95 shadow-2xl shadow-white/10"
            >
              CALL NOW <Phone size={24} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Floating Badges */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 hidden lg:flex items-center gap-4 bg-white/5 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-2xl"
        >
          <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center">
            <ShieldCheck size={28} />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-400">100% PURE</div>
            <div className="text-sm font-black uppercase">Certified Clean</div>
          </div>
        </motion.div>
      </section>

      {/* --- AUTO-SCROLLING MARQUEE --- */}
      <div className="py-10 bg-white/5 border-y border-white/5 overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 text-2xl font-black italic tracking-tighter text-gray-800 uppercase">
              <Droplets className="text-orange-500" /> VR BEVERAGES • QUALITY WATER • PURE HYDRATION
            </div>
          ))}
        </motion.div>
      </div>

      {/* --- ABOUT SECTION --- */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-orange-500/20 blur-3xl rounded-full" />
            <span className="text-orange-500 font-black tracking-widest uppercase text-sm mb-4 inline-block">Since 2015</span>
            <h2 className="text-5xl md:text-7xl font-black italic mb-8 leading-[1.1] tracking-tighter">
              WE CARE FOR EVERY <span className="text-orange-500">DROP</span> YOU DRINK
            </h2>
            <p className="text-gray-400 text-xl font-medium leading-relaxed mb-10">
              VR Beverages stands as a beacon of purity in the processed drinking water industry. Our state-of-the-art Monoblock system ensures zero human contact during the bottling process.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Oxygen Enriched",
                "Advanced UV Filtration",
                "Ozone Treatment",
                "Mineral Balanced",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5"
                >
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center text-green-500">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="font-bold">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group"
          >
            <Image src="/pani1.png" alt="Pure Water" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10">
              <div className="text-4xl font-black italic mb-2">SAFE • CLEAN</div>
              <div className="text-gray-400 font-medium">Bottled at source with zero human contact.</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- INFINITE GALLERY SLIDER --- */}
      <section className="py-20 bg-black/50 overflow-hidden">
        <div className="px-6 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-black italic tracking-tighter">OUR INFRASTRUCTURE</h2>
            <p className="text-gray-500 font-medium translate-y-1">The heartbeat of our purification process.</p>
          </div>
          <div className="text-8xl font-black opacity-5 pointer-events-none absolute right-0">GALLERY</div>
        </div>

        <div className="flex gap-6 animate-infinite-scroll">
          <motion.div
            animate={{ x: [0, -2000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {[...galleryImages, ...galleryImages].map((img, i) => (
              <div key={i} className="relative w-[400px] h-[300px] rounded-[2.5rem] overflow-hidden border border-white/5 flex-shrink-0 group">
                <Image
                  src={img}
                  alt="Gallery"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <span className="px-6 py-2 bg-white text-black rounded-full font-black text-sm uppercase">View Factory</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- RANGE SECTION --- */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent to-orange-500/5">
        <div className="max-w-7xl mx-auto text-center space-y-20">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase">Available Range</h2>
            <div className="w-24 h-2 bg-orange-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { size: "250ml", desc: "Perfect for events & meetings", icon: <Award size={40} className="text-orange-500" /> },
              { size: "500ml", desc: "On-the-go hydration", icon: <Zap size={40} className="text-orange-500" /> },
              { size: "1 LITRE", desc: "Standard daily hydration", icon: <Droplets size={40} className="text-orange-500" /> }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -20 }}
                className="bg-gray-900/50 p-12 rounded-[3.5rem] border border-gray-800 hover:border-orange-500/30 transition-all space-y-6"
              >
                <div className="w-20 h-20 bg-orange-500/10 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-4xl font-black italic tracking-tight">{item.size}</h3>
                <p className="text-gray-500 font-medium">{item.desc}</p>
                <button className="text-orange-500 font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all uppercase tracking-widest text-sm">
                  Inquire Now <ArrowRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes infinite-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}