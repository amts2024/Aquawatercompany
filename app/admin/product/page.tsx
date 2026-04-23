"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, createProduct } from "@/redux/slices/productSlice";
import { RootState, AppDispatch } from "@/redux/store";
import { 
    Plus, 
    Search, 
    Edit2, 
    Trash2, 
    ArrowLeft, 
    Check, 
    ChevronRight, 
    Image as ImageIcon, 
    List, 
    Info, 
    Save, 
    X 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
    _id?: string;
    slug?: string;
    title: string;
    description: string;
    sliderImages: string[];
    images: string[];
    points: string[];
    keyFeatures: string[];
    Customization: string;
}

export default function AdminProductManager() {
    const dispatch = useDispatch<AppDispatch>();
    const { items: productsList, status } = useSelector((state: RootState) => state.product);
    
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const [searchTerm, setSearchTerm] = useState("");
    const [view, setView] = useState<"list" | "editor">("list");
    const [step, setStep] = useState(1);
    const [editingId, setEditingId] = useState<string | null>(null);
    
    // Form state Initializer
    const initialFormState: Product = {
        title: "",
        description: "",
        sliderImages: [""],
        images: [""],
        points: [""],
        keyFeatures: [""],
        Customization: ""
    };
    
    const [formData, setFormData] = useState<Product>(initialFormState);

    // Filtered products
    const filteredProducts = Array.isArray(productsList) ? productsList.filter((product: Product) => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (product._id && product._id.toLowerCase().includes(searchTerm.toLowerCase()))
    ) : [];

    // Handlers
    const handleAddNew = () => {
        setEditingId(null);
        setFormData(initialFormState);
        setStep(1);
        setView("editor");
    };

    const handleEdit = (product: Product) => {
        setEditingId(product._id || null);
        setFormData(product);
        setStep(1);
        setView("editor");
    };

    const handleDelete = (id: string) => {
        if (confirm(`Are you sure you want to delete this product?`)) {
            // In a real app, dispatch a delete action
            alert("Delete functionality to be implemented in API");
        }
    };

    const handleFormChange = (field: keyof Product, value: string | string[]) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleListChange = (field: "sliderImages" | "images" | "points" | "keyFeatures", index: number, value: string) => {
        const newList = [...(formData[field] as string[])];
        newList[index] = value;
        handleFormChange(field, newList);
    };

    const addListItem = (field: "sliderImages" | "images" | "points" | "keyFeatures") => {
        handleFormChange(field, [...(formData[field] as string[]), ""]);
    };

    const removeListItem = (field: "sliderImages" | "images" | "points" | "keyFeatures", index: number) => {
        const newList = (formData[field] as string[]).filter((_, i) => i !== index);
        handleFormChange(field, newList.length > 0 ? newList : [""]);
    };

    const saveProduct = () => {
        const slug = formData.slug || formData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        dispatch(createProduct({ ...formData, slug }));
        setView("list");
    };

    // Render Components
    const renderList = () => (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Product Inventory</h1>
                    <p className="text-gray-400 mt-1">Manage your water treatment solutions and plants.</p>
                </div>
                <button 
                    onClick={handleAddNew}
                    className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all shadow-lg shadow-orange-500/20 active:scale-95"
                >
                    <Plus size={20} />
                    <span>Add New Product</span>
                </button>
            </div>

            <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" size={20} />
                <input 
                    type="text"
                    placeholder="Search products by title or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-900/50 border border-gray-800 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/10 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all"
                />
            </div>

            <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 border-b border-gray-800">
                                <th className="px-8 py-5 text-sm font-semibold text-gray-400 uppercase tracking-widest">Product Info</th>
                                <th className="px-8 py-5 text-sm font-semibold text-gray-400 uppercase tracking-widest">Specifications</th>
                                <th className="px-8 py-5 text-sm font-semibold text-gray-400 uppercase tracking-widest">Features</th>
                                <th className="px-8 py-5 text-sm font-semibold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/50">
                            {filteredProducts.map((product: Product) => (
                                <tr key={product._id} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 font-bold overflow-hidden">
                                                {product.images[0] ? (
                                                     <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                                                 ) : (
                                                     product.title[0]
                                                 )}
                                             </div>
                                             <div>
                                                 <div className="font-bold text-white text-lg group-hover:text-orange-400 transition-colors">{product.title}</div>
                                                 <div className="text-xs text-gray-500 font-mono mt-1">ID: {product._id}</div>
                                             </div>
                                         </div>
                                     </td>
                                     <td className="px-8 py-6">
                                         <div className="flex flex-wrap gap-2">
                                             <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full border border-blue-500/20">
                                                 {product.points.length} Specs
                                             </span>
                                         </div>
                                     </td>
                                     <td className="px-8 py-6">
                                         <div className="flex flex-wrap gap-2">
                                             <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full border border-green-500/20">
                                                 {product.keyFeatures.length} Features
                                             </span>
                                         </div>
                                     </td>
                                     <td className="px-8 py-6 text-right">
                                         <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                             <button 
                                                 onClick={() => handleEdit(product)}
                                                 className="p-2.5 bg-gray-800 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl transition-all border border-gray-700" 
                                                 title="Edit"
                                             >
                                                 <Edit2 size={18} />
                                             </button>
                                             <button 
                                                 onClick={() => handleDelete(product._id || "")}
                                                 className="p-2.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all border border-red-500/20" 
                                                 title="Delete"
                                             >
                                                 <Trash2 size={18} />
                                             </button>
                                         </div>
                                     </td>
                                </tr>
                            ))}
                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="p-4 bg-gray-800 rounded-full text-gray-500">
                                                <Search size={32} />
                                            </div>
                                            <div className="text-gray-400 text-lg">No products found matching your search.</div>
                                            <button onClick={() => setSearchTerm("")} className="text-orange-500 font-medium hover:underline">Clear all filters</button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );

    const renderEditor = () => (
        <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-4xl mx-auto space-y-8"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                    <button 
                        onClick={() => setView("list")}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Inventory</span>
                    </button>
                    <h2 className="text-3xl font-bold text-white">
                        {editingId ? "Edit Product" : "Create New Product"}
                    </h2>
                </div>
                
                {/* Stepper UI */}
                <div className="flex items-center gap-3 bg-gray-900 p-2 rounded-2xl border border-gray-800">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center">
                            <div 
                                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all ${
                                    step === s 
                                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30" 
                                    : step > s 
                                        ? "bg-green-500/20 text-green-500" 
                                        : "text-gray-600"
                                }`}
                            >
                                {step > s ? <Check size={18} /> : s}
                            </div>
                            {s < 3 && <div className={`w-8 h-0.5 mx-1 rounded-full ${step > s ? "bg-green-500/20" : "bg-gray-800"}`} />}
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                    {step === 1 && <Info size={120} />}
                    {step === 2 && <List size={120} />}
                    {step === 3 && <ImageIcon size={120} />}
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div 
                            key="step1"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="space-y-8"
                        >
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-400 ml-1 uppercase tracking-wider">Product Title</label>
                                        <input 
                                            value={formData.title}
                                            onChange={(e) => handleFormChange("title", e.target.value)}
                                            placeholder="Enter product title..."
                                            className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none transition-all placeholder:text-gray-700"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-400 ml-1 uppercase tracking-wider">Description</label>
                                        <textarea 
                                            value={formData.description}
                                            onChange={(e) => handleFormChange("description", e.target.value)}
                                            placeholder="Enter product description..."
                                            rows={4}
                                            className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none transition-all placeholder:text-gray-700 resize-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-400 ml-1 uppercase tracking-wider">Customization Details</label>
                                        <textarea 
                                            value={formData.Customization}
                                            onChange={(e) => handleFormChange("Customization", e.target.value)}
                                            placeholder="Details about customization options..."
                                            rows={3}
                                            className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none transition-all placeholder:text-gray-700 resize-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div 
                            key="step2"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="space-y-12"
                        >
                            <div className="space-y-6">
                                <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl backdrop-blur-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-orange-500/10 text-orange-500 rounded-lg">
                                            <Check size={18} />
                                        </div>
                                        <h3 className="font-bold text-lg text-white">Specifications (Points)</h3>
                                    </div>
                                    <button 
                                        onClick={() => addListItem("points")}
                                        className="text-sm bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl transition-all font-medium"
                                    >
                                        Add Point
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {formData.points.map((point, idx) => (
                                        <div key={`point-${idx}`} className="relative group">
                                            <input 
                                                value={point}
                                                onChange={(e) => handleListChange("points", idx, e.target.value)}
                                                placeholder={`Specification #${idx + 1}`}
                                                className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-xl p-3 text-white outline-none transition-all pr-10"
                                            />
                                            <button 
                                                onClick={() => removeListItem("points", idx)}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl backdrop-blur-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                                            <List size={18} />
                                        </div>
                                        <h3 className="font-bold text-lg text-white">Key Features</h3>
                                    </div>
                                    <button 
                                        onClick={() => addListItem("keyFeatures")}
                                        className="text-sm bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl transition-all font-medium"
                                    >
                                        Add Feature
                                    </button>
                                </div>
                                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {formData.keyFeatures.map((feature, idx) => (
                                        <div key={`feat-${idx}`} className="relative group flex items-center gap-3">
                                            <span className="text-gray-600 font-mono text-sm">{idx + 1}.</span>
                                            <input 
                                                value={feature}
                                                onChange={(e) => handleListChange("keyFeatures", idx, e.target.value)}
                                                placeholder="Feature description..."
                                                className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-xl p-3 text-white outline-none transition-all pr-12"
                                            />
                                            <button 
                                                onClick={() => removeListItem("keyFeatures", idx)}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div 
                            key="step3"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="space-y-12"
                        >
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold text-xl text-white">Product Images Gallery</h3>
                                    <button 
                                        onClick={() => addListItem("images")}
                                        className="text-sm bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-xl transition-all"
                                    >
                                        Add Image URL
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {formData.images.map((img, idx) => (
                                        <div key={`img-${idx}`} className="bg-black/40 border border-gray-800 rounded-3xl p-4 space-y-4 relative group">
                                            <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden flex items-center justify-center border border-gray-800">
                                                {img ? (
                                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <ImageIcon size={32} className="text-gray-800" />
                                                )}
                                            </div>
                                            <input 
                                                value={img}
                                                onChange={(e) => handleListChange("images", idx, e.target.value)}
                                                placeholder="Enter image URL..."
                                                className="w-full bg-black/40 border border-gray-800 rounded-xl p-3 text-sm text-white outline-none"
                                            />
                                            <button 
                                                onClick={() => removeListItem("images", idx)}
                                                className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full transition-all"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold text-xl text-white">Slider Promotional Images</h3>
                                    <button 
                                        onClick={() => addListItem("sliderImages")}
                                        className="text-sm bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-xl transition-all"
                                    >
                                        Add Slider URL
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {formData.sliderImages.map((img, idx) => (
                                        <div key={`slide-${idx}`} className="relative group aspect-square bg-black/40 border border-gray-800 rounded-2xl overflow-hidden p-2">
                                            <div className="w-full h-full bg-gray-900 rounded-xl overflow-hidden flex items-center justify-center">
                                                {img ? (
                                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <ImageIcon size={24} className="text-gray-800" />
                                                )}
                                            </div>
                                            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-center gap-2">
                                                <input 
                                                    value={img}
                                                    onFocus={(e) => e.target.select()}
                                                    onChange={(e) => handleListChange("sliderImages", idx, e.target.value)}
                                                    className="w-full bg-gray-950 border border-gray-800 rounded-lg p-1.5 text-[10px] text-white outline-none"
                                                />
                                                <button 
                                                    onClick={() => removeListItem("sliderImages", idx)}
                                                    className="w-full py-1.5 bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-[10px] font-bold transition-all"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Editor Footer */}
                <div className="mt-12 pt-8 border-t border-gray-800 flex justify-between items-center">
                    <button 
                        onClick={() => step === 1 ? setView("list") : setStep(s => s - 1)}
                        className="px-8 py-3 rounded-2xl font-semibold text-gray-400 hover:text-white hover:bg-white/5 transition-all outline-none"
                    >
                        {step === 1 ? "Cancel" : "Previous Step"}
                    </button>
                    
                    <div className="flex gap-4">
                        {step < 3 ? (
                            <button 
                                onClick={() => setStep(s => s + 1)}
                                disabled={!formData.title}
                                className="flex items-center gap-2 bg-white text-black px-10 py-3 rounded-2xl font-bold hover:bg-orange-500 hover:text-white transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span>Continue</span>
                                <ChevronRight size={18} />
                            </button>
                        ) : (
                            <button 
                                onClick={saveProduct}
                                className="flex items-center gap-2 bg-orange-500 text-white px-10 py-3 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 active:scale-95"
                            >
                                <Save size={18} />
                                <span>{editingId ? "Update Product" : "Publish Product"}</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-12 font-sans selection:bg-orange-500 selection:text-white">
            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #333;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #ff6a00;
                }
            `}</style>
            
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    {view === "list" ? renderList() : renderEditor()}
                </AnimatePresence>
            </div>
        </div>
    );
}