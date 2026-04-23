"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Phone, Mail, User, MessageSquare, Clock } from "lucide-react";
import { useDispatch } from "react-redux";
import { createEnquiry } from "@/redux/slices/enquirySlice";
import { AppDispatch } from "@/redux/store";

interface QuickEnquiryPopupProps {
    isOpen: boolean;
    onClose: () => void;
    productTitle?: string;
}

const QuickEnquiryPopup: React.FC<QuickEnquiryPopupProps> = ({ isOpen, onClose, productTitle }) => {
    const dispatch = useDispatch<AppDispatch>();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const displayMessage = productTitle 
                ? `[Product: ${productTitle}] ${formData.message}`
                : formData.message;
                
            await dispatch(createEnquiry({
                ...formData,
                message: displayMessage
            })).unwrap();
            
            alert("Thank you! Your enquiry has been sent successfully.");
            setFormData({ name: "", email: "", phone: "", message: "" });
            onClose();
        } catch (error) {
            alert("Failed to send enquiry. Please try again later.");
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 m-auto h-fit max-w-lg w-full bg-white rounded-3xl shadow-2xl z-[101] overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header Image/Pattern */}
                        <div className="h-32 bg-gradient-to-r from-[#001d4a] to-[#0050b3] relative flex items-center px-8">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full pointer-events-none" />
                            <div className="relative">
                                <h2 className="text-white text-2xl font-bold">Quick Enquiry</h2>
                                <p className="text-blue-200 text-sm mt-1">Get a response within 2 hours</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Form Body */}
                        <div className="p-8">
                            {productTitle && (
                                <div className="mb-6 p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#001d4a] flex items-center justify-center text-white shrink-0">
                                        <MessageSquare size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-blue-500 font-bold uppercase tracking-wider">Interested in</p>
                                        <p className="text-sm font-semibold text-[#001d4a]">{productTitle}</p>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Name Input */}
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500 ml-1 flex items-center gap-1">
                                            <User size={12} /> Full Name
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 focus:border-[#FF6B00] transition-all text-sm"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>

                                    {/* Phone Input */}
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500 ml-1 flex items-center gap-1">
                                            <Phone size={12} /> Phone Number
                                        </label>
                                        <input
                                            required
                                            type="tel"
                                            placeholder="+91 1234567890"
                                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 focus:border-[#FF6B00] transition-all text-sm"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>

                                {/* Email Input */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-500 ml-1 flex items-center gap-1">
                                        <Mail size={12} /> Email Address
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 focus:border-[#FF6B00] transition-all text-sm"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                {/* Message Input */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-500 ml-1 flex items-center gap-1">
                                        <MessageSquare size={12} /> Requirement
                                    </label>
                                    <textarea
                                        required
                                        rows={3}
                                        placeholder="How can we help you?"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 focus:border-[#FF6B00] transition-all text-sm resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#FF6B00] hover:bg-[#e05a00] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-[#FF6B00]/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
                                >
                                    <Send size={18} />
                                    Submit Requirement
                                </button>

                                <div className="flex flex-col items-center justify-center gap-3 text-[11px] text-gray-400 pt-2">
                                    <div className="flex items-center gap-2">
                                        <Clock size={12} />
                                        <span>Average response time: <span className="text-gray-600 font-semibold">1.5 Hours</span></span>
                                    </div>
                                    <div className="w-full h-px bg-gray-100 my-1" />
                                    <div className="flex flex-col items-center gap-2">
                                        <p className="font-bold text-gray-500 uppercase tracking-widest text-[9px]">Direct Contact</p>
                                        <div className="flex gap-4">
                                            <a href="tel:+917317557777" className="flex items-center gap-1.5 text-[#001d4a] font-bold hover:text-[#FF6B00] transition-colors">
                                                <Phone size={12} className="text-[#FF6B00]" /> 7317557777
                                            </a>
                                            <a href="tel:+919307911056" className="flex items-center gap-1.5 text-[#001d4a] font-bold hover:text-[#FF6B00] transition-colors">
                                                <Phone size={12} className="text-[#FF6B00]" /> 9307911056
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default QuickEnquiryPopup;
