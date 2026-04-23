"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "@/redux/slices/categorySlice";
import { RootState, AppDispatch } from "@/redux/store";
import { 
    ChevronRight, 
    ArrowRight, 
    Phone, 
    MessageSquare, 
    Info, 
    Droplets, 
    Zap, 
    Factory, 
    Box, 
    ClipboardList, 
    Settings,
    Loader2,
    AlertCircle
} from "lucide-react";

// Icon mapping to convert string icon names from backend to Lucide components
const IconMap: Record<string, React.ReactNode> = {
    Droplets: <Droplets className="w-6 h-6" />,
    Zap: <Zap className="w-6 h-6" />,
    Factory: <Factory className="w-6 h-6" />,
    Box: <Box className="w-6 h-6" />,
    ClipboardList: <ClipboardList className="w-6 h-6" />,
    Settings: <Settings className="w-6 h-6" />,
};

interface Category {
    slug: string;
    title: string;
    description: string;
    iconName: string;
    image: string;
    count: string;
}

export default function CategoriesPage() {
    const dispatch = useDispatch<AppDispatch>();
    const { items: categories, status } = useSelector((state: RootState) => state.category);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    useEffect(() => {
        if (status === 'succeeded') {
            setIsLoading(false);
        } else if (status === 'failed') {
            setIsLoading(false);
            setError("Unable to load categories. Please ensure the backend server is running.");
        } else if (status === 'loading') {
            setIsLoading(true);
        }
    }, [status]);

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            {/* Hero Section */}
            <section className="relative h-[450px] flex items-center justify-center overflow-hidden bg-[#001d4a]">
                {/* Background Decorative Elements */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#FF6B00]/10 rounded-full blur-[120px]" />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-blue-200 text-sm font-medium border border-white/20 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-ping" />
                        Live Dynamic Solutions
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight"
                    >
                        Product <span className="text-[#FF6B00]">Categories</span>
                    </motion.h1>
                    
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-blue-100 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed"
                    >
                        Explore our comprehensive range of high-purity water treatment and beverage production machinery,
                        now updated in real-time.
                    </motion.p>
                </div>

                {/* Breadcrumbs */}
                <div className="absolute bottom-10 left-0 right-0 z-10">
                    <div className="container mx-auto px-4 flex justify-center">
                        <motion.div 
                             initial={{ opacity: 0 }}
                             animate={{ opacity: 1 }}
                             transition={{ delay: 0.5 }}
                             className="flex items-center gap-2 text-white/60 text-sm bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10"
                        >
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <ChevronRight size={14} />
                            <span className="text-white font-medium">Categories</span>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Categories Content */}
            <section className="py-24 relative min-h-[400px]">
                <div className="container mx-auto px-4">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-12 h-12 text-[#FF6B00] animate-spin" />
                            <p className="text-[#001d4a] font-medium pulse">Synchronizing with system...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 border border-red-100">
                                <AlertCircle className="w-8 h-8 text-red-500" />
                            </div>
                            <h3 className="text-xl font-bold text-[#001d4a] mb-2">Connection Error</h3>
                            <p className="text-gray-500 max-w-md">{error}</p>
                            <button 
                                onClick={() => window.location.reload()}
                                className="mt-6 px-6 py-2 bg-[#001d4a] text-white rounded-xl hover:bg-[#001d4a]/90 transition-all font-bold text-sm"
                            >
                                Retry Connection
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {categories.map((cat, index) => (
                                <motion.div
                                    key={cat.slug}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <Link href={`/public/product?id=${cat.slug}`} className="group relative block h-full">
                                        <div className="bg-white rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,29,74,0.1)] transition-all duration-700 h-full flex flex-col border border-gray-100/50 group-hover:border-[#FF6B00]/20">
                                            
                                            {/* Image Header */}
                                            <div className="relative h-60 overflow-hidden bg-gray-50">
                                                <Image
                                                    src={cat.image}
                                                    alt={cat.title}
                                                    fill
                                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#001d4a]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                                
                                                {/* Floating Icon */}
                                                <div className="absolute bottom-6 left-6 z-10">
                                                    <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/30 shadow-2xl group-hover:bg-[#FF6B00] group-hover:border-[#FF6B00] transition-all duration-500">
                                                        {IconMap[cat.iconName] || <Box className="w-6 h-6" />}
                                                    </div>
                                                </div>

                                                {/* Model Count Badge */}
                                                <div className="absolute top-6 right-6 z-10">
                                                    <span className="bg-white/90 backdrop-blur-sm text-[#001d4a] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm border border-white">
                                                        {cat.count}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Card Body */}
                                            <div className="p-8 flex-1 flex flex-col">
                                                <div className="mb-4">
                                                    <h3 className="text-2xl font-bold text-[#001d4a] group-hover:text-[#FF6B00] transition-colors duration-300">
                                                        {cat.title}
                                                    </h3>
                                                    <div className="w-10 h-1 bg-[#FF6B00] mt-2 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                                                </div>
                                                
                                                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                                                    {cat.description}
                                                </p>

                                                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                                    <span className="text-[13px] font-bold text-[#001d4a] flex items-center gap-2 group-hover:gap-3 transition-all">
                                                        View Details
                                                        <ArrowRight size={16} className="text-[#FF6B00]" />
                                                    </span>
                                                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#001d4a] transition-colors duration-500">
                                                        <ChevronRight size={18} className="text-gray-300 group-hover:text-white" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Support & CTA Section */}
            <section className="pb-24 pt-12">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-[#001d4a] rounded-[48px] p-8 md:p-16 relative overflow-hidden shadow-2xl"
                    >
                        {/* Decorative blobs for CTA */}
                        <div className="absolute top-[-50%] right-[-10%] w-[60%] h-[120%] bg-blue-600/20 rounded-full blur-[100px]" />
                        <div className="absolute bottom-[-20%] left-[-5%] w-[30%] h-[60%] bg-[#FF6B00]/10 rounded-full blur-[80px]" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                            <div className="max-w-2xl text-center lg:text-left">
                                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                                    Need a custom <span className="text-[#FF6B00]">solution</span> for your facility?
                                </h2>
                                <p className="text-blue-100/70 text-lg leading-relaxed">
                                    Our technical experts are ready to assist you in designing the perfect system 
                                    tailored to your specific water quality and production volume requirements.
                                </p>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                                <Link
                                    href="/public/contact"
                                    className="bg-[#FF6B00] text-white px-10 py-5 rounded-2xl font-bold hover:bg-[#ff7b1a] transition-all flex items-center justify-center gap-3 shadow-xl shadow-orange-900/20 group"
                                >
                                    <MessageSquare size={20} className="group-hover:rotate-12 transition-transform" />
                                    Get Expert Consultation
                                </Link>
                                <a
                                    href="tel:+919999999999"
                                    className="bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all border border-white/10 flex items-center justify-center gap-3"
                                >
                                    <Phone size={20} />
                                    Call +91-9999999999
                                </a>
                            </div>
                        </div>

                        {/* Trust Badge */}
                        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center lg:justify-start gap-8 opacity-40 grayscale hover:grayscale-0 transition-all">
                            <div className="flex items-center gap-2 text-white text-sm font-medium">
                                <Info size={16} /> 24/7 Technical Support
                            </div>
                            <div className="flex items-center gap-2 text-white text-sm font-medium">
                                <Info size={16} /> Pan India Installation
                            </div>
                            <div className="flex items-center gap-2 text-white text-sm font-medium">
                                <Info size={16} /> ISO Certified Quality
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
