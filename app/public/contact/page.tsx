"use client";

import { useState } from "react";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { createEnquiry } from "@/redux/slices/enquirySlice";
import { AppDispatch } from "@/redux/store";
import { motion } from "framer-motion";
import { Phone, Mail, User, MessageSquare, Send, MapPin, Globe } from "lucide-react";

export default function ContactPage() {
    const dispatch = useDispatch<AppDispatch>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });

    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            await dispatch(createEnquiry(form)).unwrap();
            alert("Success! Your enquiry has been received. Our team will contact you shortly.");
            setForm({ name: "", phone: "", email: "", message: "" });
        } catch (error) {
            alert("Failed to send enquiry. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative w-full bg-[#001d4a] py-20 px-4 md:px-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FF6B00]/5 rounded-full blur-3xl -ml-20 -mb-20" />
                
                <div className="container mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-full mb-6"
                    >
                        <span className="text-[#FF6B00] text-xs font-bold uppercase tracking-widest">Contact Support</span>
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black text-white mb-6"
                    >
                        GET IN <span className="text-[#FF6B00]">TOUCH</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-100/70 max-w-2xl mx-auto text-lg"
                    >
                        Have questions about our water plants or spare parts? 
                        Our technical team is ready to provide expert guidance and custom solutions.
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 -mt-20 pb-24 relative z-20">
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/10 overflow-hidden border border-gray-100">
                    <div className="grid lg:grid-cols-5 h-full">
                        
                        {/* Info Panel */}
                        <div className="lg:col-span-2 bg-[#001d4a] p-10 md:p-14 text-white relative">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Globe size={180} />
                            </div>
                            
                            <div className="relative z-10 space-y-12">
                                <div>
                                    <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
                                    <p className="text-blue-200/60 font-medium">Reach out via any of these channels for immediate assistance.</p>
                                </div>

                                <div className="space-y-8">
                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#FF6B00] shrink-0 border border-white/5">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Call Us</p>
                                            <p className="text-xl font-bold">+91 7317557777</p>
                                            <p className="text-xl font-bold">+91 9307911056</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#FF6B00] shrink-0 border border-white/5">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Email Support</p>
                                            <p className="text-xl font-bold break-all">advancelifeaquapvtltd@gmail.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#FF6B00] shrink-0 border border-white/5">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Headquarters</p>
                                            <p className="text-lg font-bold leading-relaxed">Advancelife Aqua Pvt. Ltd., <br/>Industrial Zone, India</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/10">
                                    <div className="flex gap-4">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#FF6B00] transition-colors cursor-pointer group">
                                                <div className="w-4 h-4 rounded-full bg-white/20 group-hover:bg-white transition-colors" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Panel */}
                        <div className="lg:col-span-3 p-10 md:p-14 bg-white">
                            <h2 className="text-3xl font-bold text-[#001d4a] mb-8">Send an <span className="text-[#FF6B00]">Enquiry</span></h2>
                            
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                            <User size={14} className="text-[#FF6B00]" /> Name
                                        </label>
                                        <input
                                            required
                                            name="name"
                                            value={form.name}
                                            placeholder="Your full name"
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-4 focus:ring-[#FF6B00]/5 focus:border-[#FF6B00] transition-all"
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                            <Phone size={14} className="text-[#FF6B00]" /> Mobile
                                        </label>
                                        <input
                                            required
                                            name="phone"
                                            value={form.phone}
                                            placeholder="Contact number"
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-4 focus:ring-[#FF6B00]/5 focus:border-[#FF6B00] transition-all"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                        <Mail size={14} className="text-[#FF6B00]" /> Email Address
                                        <span className="text-[10px] text-gray-300 normal-case ml-auto font-medium">Optional</span>
                                    </label>
                                    <input
                                        name="email"
                                        value={form.email}
                                        placeholder="email@example.com"
                                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-4 focus:ring-[#FF6B00]/5 focus:border-[#FF6B00] transition-all"
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                        <MessageSquare size={14} className="text-[#FF6B00]" /> Your Message
                                    </label>
                                    <textarea
                                        required
                                        name="message"
                                        value={form.message}
                                        placeholder="Briefly describe your requirements..."
                                        rows={4}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-4 focus:ring-[#FF6B00]/5 focus:border-[#FF6B00] transition-all resize-none"
                                        onChange={handleChange}
                                    />
                                </div>

                                <button 
                                    disabled={isSubmitting}
                                    className="group w-full bg-[#FF6B00] hover:bg-[#e05a00] disabled:bg-gray-400 text-white font-black py-5 rounded-2xl shadow-xl shadow-orange-500/20 transition-all flex items-center justify-center gap-3 transform active:scale-[0.98]"
                                >
                                    {isSubmitting ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            SUBMIT REQUIREMENT
                                            <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </button>

                                <p className="text-center text-xs text-gray-400 font-medium pt-2">
                                    Our typical response time is under 2 hours during business hours.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}