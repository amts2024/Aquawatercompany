"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { createEnquiry } from "@/redux/slices/enquirySlice";
import { AppDispatch } from "@/redux/store";
import { 
    Mail, 
    Phone, 
    MapPin, 
    Send, 
    CheckCircle2, 
    Clock, 
    MessageCircle,
    ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
    const dispatch = useDispatch<AppDispatch>();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await dispatch(createEnquiry(formData)).unwrap();
            setIsSubmitted(true);
            setFormData({ name: "", email: "", phone: "", message: "" });
        } catch (error) {
            alert("Failed to send message. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-white">
            {/* Hero Section */}
            <div className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />
                
                <div className="max-w-7xl mx-auto px-6 relative">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-4"
                    >
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
                            GET IN TOUCH
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
                            Have questions about our water treatment solutions? Our team of experts is here to help you solve your pure water needs.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Contact Info */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-12"
                    >
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold">Contact Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-3xl space-y-4 group hover:border-orange-500/30 transition-all">
                                    <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">Call Us</div>
                                        <div className="text-gray-400">+91 99999 00000</div>
                                    </div>
                                </div>
                                <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-3xl space-y-4 group hover:border-orange-500/30 transition-all">
                                    <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">Email Us</div>
                                        <div className="text-gray-400">info@lifewater.com</div>
                                    </div>
                                </div>
                                <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-3xl space-y-4 group hover:border-orange-500/30 transition-all md:col-span-2">
                                    <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">Our Location</div>
                                        <div className="text-gray-400">Plot No. 123, Industrial Area Phase II, Ahmedabad, Gujarat, India</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-[2.5rem] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                                <Clock size={160} />
                            </div>
                            <div className="relative space-y-4">
                                <h3 className="text-2xl font-black italic tracking-tight">24/7 SUPPORT AVAILABLE</h3>
                                <p className="text-white/80 font-medium">Emergency support for industrial plants and commercial maintenance.</p>
                                <button className="bg-white text-orange-600 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                                    Emergency Call <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gray-900/50 border border-gray-800 rounded-[3rem] p-8 md:p-12 backdrop-blur-xl relative"
                    >
                        <AnimatePresence mode="wait">
                            {!isSubmitted ? (
                                <motion.form 
                                    key="contact-form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onSubmit={handleSubmit} 
                                    className="space-y-6"
                                >
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-500 ml-1 uppercase tracking-widest">Full Name</label>
                                        <input 
                                            required
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none transition-all placeholder:text-gray-700"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-500 ml-1 uppercase tracking-widest">Email Address</label>
                                            <input 
                                                required
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none transition-all placeholder:text-gray-700"
                                                placeholder="email@example.com"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-500 ml-1 uppercase tracking-widest">Phone Number</label>
                                            <input 
                                                required
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none transition-all placeholder:text-gray-700"
                                                placeholder="+91 00000 00000"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-500 ml-1 uppercase tracking-widest">How can we help?</label>
                                        <textarea 
                                            required
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={5}
                                            className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none transition-all placeholder:text-gray-700 resize-none"
                                            placeholder="Tell us about your requirements..."
                                        />
                                    </div>

                                    <button 
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-orange-500/20 disabled:opacity-50"
                                    >
                                        {isLoading ? "SENDING..." : (
                                            <>SEND MESSAGE <Send size={24} /></>
                                        )}
                                    </button>
                                </motion.form>
                            ) : (
                                <motion.div 
                                    key="success-message"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
                                >
                                    <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center border border-green-500/20">
                                        <CheckCircle2 size={48} />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-bold">Message Sent!</h3>
                                        <p className="text-gray-400">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                                    </div>
                                    <button 
                                        onClick={() => setIsSubmitted(false)}
                                        className="text-orange-500 font-bold hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
