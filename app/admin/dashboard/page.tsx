"use client";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "@/redux/slices/productSlice";
import { fetchCategories } from "@/redux/slices/categorySlice";
import { fetchSpareParts } from "@/redux/slices/sparePartSlice";
import { fetchEnquiries } from "@/redux/slices/enquirySlice";
import { RootState, AppDispatch } from "@/redux/store";
import { 
    LayoutDashboard, 
    Package, 
    Layers, 
    Wrench, 
    Inbox, 
    Activity,
    Database,
    Globe,
    Server,
    Zap,
    LogOut
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AdminDashboardProps {
    onLogout?: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
    const dispatch = useDispatch<AppDispatch>();
    
    const products = useSelector((state: RootState) => state.product.items);
    const categories = useSelector((state: RootState) => state.category.items);
    const spareParts = useSelector((state: RootState) => state.sparePart.items);
    const enquiries = useSelector((state: RootState) => state.enquiry.items);

    useEffect(() => {
        dispatch(fetchProducts());
        dispatch(fetchCategories());
        dispatch(fetchSpareParts());
        dispatch(fetchEnquiries());
    }, [dispatch]);

    const stats = [
        { title: "Total Products", count: products.length, icon: Package, color: "blue" },
        { title: "Categories", count: categories.length, icon: Layers, color: "orange" },
        { title: "Spare Parts", count: spareParts.length, icon: Wrench, color: "purple" },
        { title: "Active Enquiries", count: enquiries.length, icon: Inbox, color: "green" },
    ];

    return (
        <div className="min-h-screen bg-black text-white p-8">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-3">
                            <LayoutDashboard className="text-orange-500" size={36} />
                            Admin Dashboard
                        </h1>
                        <p className="text-gray-400 mt-2 font-medium">Real-time database overview and system status.</p>
                    </div>
                    
                    <div className="bg-gray-950/50 border border-gray-800 rounded-2xl px-6 py-3 flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <Server size={18} className="text-green-500" />
                            <span className="text-sm font-bold text-gray-300">API: 7002</span>
                        </div>
                        <div className="w-px h-4 bg-gray-800" />
                        <div className="flex items-center gap-2">
                            <Database size={18} className="text-orange-500" />
                            <span className="text-sm font-bold text-gray-300">DB: Connected</span>
                        </div>
                        <div className="w-px h-4 bg-gray-800" />
                        <button 
                            onClick={onLogout}
                            className="flex items-center gap-2 hover:text-orange-500 transition-colors"
                        >
                            <LogOut size={18} />
                            <span className="text-sm font-bold">Logout</span>
                        </button>
                    </div>
                </div>

                {/* Main Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <motion.div 
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-gray-900/50 border border-gray-800 p-8 rounded-[2.5rem] relative overflow-hidden group hover:border-orange-500/50 transition-all cursor-default"
                        >
                            <div className={`p-4 bg-${stat.color}-500/10 rounded-2xl inline-block mb-6`}>
                                <stat.icon className={`text-${stat.color}-500`} size={32} />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-2">{stat.title}</h3>
                                <div className="text-5xl font-black text-white tabular-nums">{stat.count}</div>
                            </div>
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <stat.icon size={120} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* System Activity & Settings */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-gray-950/30 border border-gray-800 rounded-[3rem] p-10">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <Activity className="text-orange-500" size={24} />
                            Recent Registry
                        </h3>
                        <div className="space-y-4">
                            {enquiries.length > 0 ? (
                                [...enquiries]
                                    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                                    .slice(0, 4)
                                    .map((enquiry: any, i) => (
                                        <div key={enquiry._id} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/50" />
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-gray-200">New Lead: {enquiry.name}</span>
                                                    <span className="text-xs text-gray-500 truncate max-w-[200px]">{enquiry.message}</span>
                                                </div>
                                            </div>
                                            <span className="text-sm text-gray-500 font-medium whitespace-nowrap">
                                                {new Date(enquiry.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    ))
                            ) : (
                                <p className="text-gray-500 text-center py-10 font-medium">No recent activity found.</p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-orange-500/10 h-full">
                            <Zap size={40} className="mb-6" />
                            <h3 className="text-2xl font-black mb-4">Quick Config</h3>
                            <p className="text-white/80 font-medium mb-8">Currently operating via API on port 7002 as defined in your .env configuration.</p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 bg-black/20 p-3 rounded-xl">
                                    <Globe size={16} />
                                    <span className="text-xs font-mono">http://localhost:7002</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}