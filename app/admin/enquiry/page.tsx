"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEnquiries, deleteEnquiry } from "@/redux/slices/enquirySlice";
import { RootState, AppDispatch } from "@/redux/store";
import { 
    Mail, 
    Phone, 
    MessageSquare, 
    Calendar, 
    Trash2, 
    Search,
    User,
    ChevronRight,
    Filter
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminEnquiryManager() {
    const dispatch = useDispatch<AppDispatch>();
    const { items: enquiries, status } = useSelector((state: RootState) => state.enquiry);

    useEffect(() => {
        dispatch(fetchEnquiries());
    }, [dispatch]);

    const [searchTerm, setSearchTerm] = useState("");

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this enquiry?")) {
            try {
                await dispatch(deleteEnquiry(id)).unwrap();
            } catch (error) {
                alert("Failed to delete enquiry.");
            }
        }
    };

    const filteredEnquiries = Array.isArray(enquiries) ? enquiries.filter((enquiry: any) => 
        enquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        enquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        enquiry.phone.includes(searchTerm)
    ) : [];

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-12">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-white">CUSTOMER ENQUIRIES</h1>
                        <p className="text-gray-500 mt-2 font-medium tracking-wide">Manage lead requests and contact messages.</p>
                    </div>
                    
                    <div className="flex items-center gap-4 bg-gray-900/50 p-2 rounded-2xl border border-gray-800">
                        <div className="px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-500/20">
                            {filteredEnquiries.length} TOTAL leads
                        </div>
                    </div>
                </div>

                {/* Search & Filters */}
                <div className="flex gap-4">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" size={20} />
                        <input 
                            type="text"
                            placeholder="Search by name, email or phone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-900/40 border border-gray-800 focus:border-orange-500/50 focus:ring-4 focus:ring-orange-500/5 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-gray-600"
                        />
                    </div>
                    <button className="bg-gray-900 border border-gray-800 p-4 rounded-2xl text-gray-400 hover:text-white hover:border-gray-700 transition-all">
                        <Filter size={20} />
                    </button>
                </div>

                {/* List */}
                <div className="grid grid-cols-1 gap-4">
                    <AnimatePresence mode="popLayout">
                        {filteredEnquiries.map((enquiry: any, idx) => (
                            <motion.div 
                                key={enquiry._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.05 }}
                                className="bg-gray-900/30 backdrop-blur-md border border-gray-800 hover:border-orange-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group transition-all"
                            >
                                <div className="flex gap-6 items-start flex-1 min-w-0">
                                    <div className="w-14 h-14 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center text-orange-500 flex-shrink-0 border border-gray-700 shadow-xl group-hover:scale-110 transition-transform">
                                        <User size={24} />
                                    </div>
                                    <div className="space-y-1 min-w-0">
                                        <h3 className="text-xl font-bold text-white truncate">{enquiry.name}</h3>
                                        <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-500">
                                            <span className="flex items-center gap-1.5"><Mail size={14} /> {enquiry.email}</span>
                                            <span className="flex items-center gap-1.5"><Phone size={14} /> {enquiry.phone}</span>
                                            <span className="flex items-center gap-1.5"><Calendar size={14} /> {new Date(enquiry.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 bg-black/40 p-4 rounded-2xl border border-gray-800/50 group-hover:border-orange-500/10 transition-colors">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-2 px-1">
                                        <MessageSquare size={10} />
                                        Customer Message
                                    </div>
                                    <p className="text-sm text-gray-400 leading-relaxed italic line-clamp-2">
                                        &quot;{enquiry.message}&quot;
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 self-end md:self-center">
                                    <button className="p-3 bg-gray-800/50 hover:bg-orange-500/10 text-gray-500 hover:text-orange-500 rounded-xl transition-all border border-gray-700/50">
                                        <ChevronRight size={20} />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(enquiry._id)}
                                        className="p-3 bg-red-500/5 hover:bg-red-500 text-red-500/50 hover:text-white rounded-xl transition-all border border-red-500/10"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredEnquiries.length === 0 && (
                        <div className="py-20 text-center bg-gray-900/20 border border-dashed border-gray-800 rounded-[2.5rem]">
                            <div className="p-6 bg-gray-900/50 rounded-full w-fit mx-auto text-gray-700 mb-4">
                                <MessageSquare size={48} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-400">No leads found</h3>
                            <p className="text-gray-600 mt-1">New enquiries will appear here as they come in.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
