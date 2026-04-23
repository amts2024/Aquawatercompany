"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, createCategory } from "@/redux/slices/categorySlice";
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
    Layers, 
    Info, 
    Save, 
    X,
    LayoutGrid
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Category {
    _id?: string;
    slug?: string;
    title: string;
    description: string;
    iconName: string;
    image: string;
    count: string;
}

export default function AdminCategoryManager() {
    const dispatch = useDispatch<AppDispatch>();
    const { items: categoriesList, status } = useSelector((state: RootState) => state.category);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    const [searchTerm, setSearchTerm] = useState("");
    const [view, setView] = useState<"list" | "editor">("list");
    const [step, setStep] = useState(1);
    const [editingId, setEditingId] = useState<string | null>(null);
    
    const initialFormState: Category = {
        title: "",
        description: "",
        iconName: "📂",
        image: "",
        count: "0"
    };
    
    const [formData, setFormData] = useState<Category>(initialFormState);

    const filteredCategories = Array.isArray(categoriesList) ? categoriesList.filter((cat: Category) => 
        cat.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (cat._id && cat._id.toLowerCase().includes(searchTerm.toLowerCase()))
    ) : [];

    const handleAddNew = () => {
        setEditingId(null);
        setFormData(initialFormState);
        setStep(1);
        setView("editor");
    };

    const handleEdit = (cat: Category) => {
        setEditingId(cat._id || null);
        setFormData(cat);
        setStep(1);
        setView("editor");
    };

    const handleDelete = (id: string) => {
        if (confirm(`Are you sure you want to delete this category?`)) {
            alert("Delete functionality to be implemented");
        }
    };

    const saveCategory = () => {
        const slug = formData.slug || formData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        dispatch(createCategory({ ...formData, slug }));
        setView("list");
    };

    const renderList = () => (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Product Categories</h1>
                    <p className="text-gray-400 mt-1">Organize your machinery into logical groupings for customers.</p>
                </div>
                <button 
                    onClick={handleAddNew}
                    className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all shadow-lg shadow-orange-500/20 active:scale-95"
                >
                    <Plus size={20} />
                    <span>Create Category</span>
                </button>
            </div>

            <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" size={20} />
                <input 
                    type="text"
                    placeholder="Search categories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-900/50 border border-gray-800 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/10 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCategories.map((cat: Category) => (
                    <motion.div 
                        key={cat._id}
                        layoutId={cat._id}
                        className="bg-gray-900/50 backdrop-blur-xl rounded-[2rem] border border-gray-800 overflow-hidden shadow-2xl group hover:border-orange-500/30 transition-all"
                    >
                        <div className="relative h-40 bg-gray-800 overflow-hidden">
                            {cat.image ? (
                                <img src={cat.image} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-4xl opacity-20">
                                    <ImageIcon size={48} />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-xl shadow-lg">
                                    {cat.iconName}
                                </div>
                                <h3 className="text-white font-bold text-lg">{cat.title}</h3>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
                                {cat.description}
                            </p>
                            <div className="flex items-center justify-between pt-4 border-t border-gray-800/50">
                                <div className="text-xs font-mono text-gray-600">ID: {cat._id}</div>
                                <div className="flex gap-2">
                                    <button 
                                        onClick={() => handleEdit(cat)}
                                        className="p-2 bg-gray-800 hover:bg-orange-500/10 text-gray-400 hover:text-orange-500 rounded-lg transition-all"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(cat._id || "")}
                                        className="p-2 bg-gray-800 hover:bg-red-500/10 text-gray-400 hover:text-red-500 rounded-lg transition-all"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filteredCategories.length === 0 && (
                <div className="bg-gray-900/50 border border-gray-800 rounded-[2rem] p-20 text-center">
                    <div className="flex flex-col items-center gap-4">
                        <div className="p-5 bg-gray-800 rounded-full text-gray-600">
                            <LayoutGrid size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-white">No categories found</h3>
                        <p className="text-gray-500 max-w-xs mx-auto">Try adjusting your search terms or create a new category.</p>
                        <button onClick={() => setSearchTerm("")} className="text-orange-500 font-bold hover:underline">Clear Search</button>
                    </div>
                </div>
            )}
        </motion.div>
    );

    const renderEditor = () => (
        <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-3xl mx-auto space-y-8"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                    <button 
                        onClick={() => setView("list")}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Categories</span>
                    </button>
                    <h2 className="text-3xl font-bold text-white">
                        {editingId ? "Edit Category" : "New Category"}
                    </h2>
                </div>
                
                <div className="flex items-center gap-3 bg-gray-900 p-2 rounded-2xl border border-gray-800">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center">
                            <div 
                                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all ${
                                    step === s ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30" : 
                                    step > s ? "bg-green-500/20 text-green-500" : "text-gray-600"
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
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none text-white">
                    {step === 1 && <Info size={120} />}
                    {step === 2 && <ImageIcon size={120} />}
                    {step === 3 && <Layers size={120} />}
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div key="s1" className="space-y-8">
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 ml-1 uppercase tracking-widest">Category Title</label>
                                    <input 
                                        value={formData.title}
                                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                                        className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none"
                                        placeholder="e.g., RO Plants"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 ml-1 uppercase tracking-widest">Description</label>
                                    <textarea 
                                        value={formData.description}
                                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                                        className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white outline-none h-32 resize-none"
                                        placeholder="Briefly describe what this category includes..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400 ml-1 uppercase tracking-widest">Icon / Emoji</label>
                                    <div className="flex gap-4">
                                        <input 
                                            value={formData.iconName}
                                            onChange={(e) => setFormData({...formData, iconName: e.target.value})}
                                            className="w-24 bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-center text-2xl outline-none"
                                        />
                                        <p className="text-sm text-gray-500 flex items-center">Use an emoji or short symbol to represent the category.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div key="s2" className="space-y-8">
                            <div className="space-y-6 text-center">
                                <div className="aspect-video max-w-md mx-auto bg-black/40 border border-gray-800 rounded-3xl overflow-hidden flex items-center justify-center relative group">
                                    {formData.image ? (
                                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <ImageIcon size={48} className="text-gray-800" />
                                    )}
                                </div>
                                <div className="space-y-2 max-w-md mx-auto">
                                    <label className="text-sm font-bold text-gray-400 ml-1 uppercase tracking-widest">Category Image URL</label>
                                    <input 
                                        value={formData.image}
                                        onChange={(e) => setFormData({...formData, image: e.target.value})}
                                        className="w-full bg-black/40 border border-gray-800 focus:border-orange-500/50 rounded-2xl p-4 text-white text-sm outline-none"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                    <p className="text-xs text-gray-600">Provide a high-quality image URL for the category banner.</p>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div key="s3" className="space-y-8">
                            <div className="bg-black/40 border border-gray-800 rounded-[2rem] p-8 space-y-6">
                                <div className="flex items-center gap-6 pb-6 border-b border-gray-800">
                                    <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center text-3xl shadow-lg">
                                        {formData.iconName}
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-bold uppercase tracking-widest">Reviewing</div>
                                        <h3 className="text-2xl font-bold text-white">{formData.title || "Untitled Category"}</h3>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-gray-800/30 p-4 rounded-xl">
                                            <div className="text-xs text-gray-500 mb-1">Image Status</div>
                                            <div className="text-sm font-medium text-white">{formData.image ? "✅ Link Provided" : "❌ No Image"}</div>
                                        </div>
                                        <div className="bg-gray-800/30 p-4 rounded-xl">
                                            <div className="text-xs text-gray-500 mb-1">Description</div>
                                            <div className="text-sm font-medium text-white">{formData.description ? "✅ Complete" : "❌ Missing"}</div>
                                        </div>
                                    </div>
                                    <div className="aspect-[4/1] w-full rounded-2xl bg-gray-800 overflow-hidden">
                                        {formData.image && <img src={formData.image} className="w-full h-full object-cover" alt="" />}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-12 pt-8 border-t border-gray-800 flex justify-between items-center">
                    <button 
                        onClick={() => step === 1 ? setView("list") : setStep(s => s - 1)}
                        className="px-8 py-3 rounded-2xl font-semibold text-gray-400 hover:text-white"
                    >
                        {step === 1 ? "Cancel" : "Previous"}
                    </button>
                    
                    <div className="flex gap-4">
                        {step < 3 ? (
                            <button 
                                onClick={() => setStep(s => s + 1)}
                                className="flex items-center gap-2 bg-white text-black px-10 py-3 rounded-2xl font-bold hover:bg-orange-500 hover:text-white transition-all shadow-xl"
                            >
                                Continue
                            </button>
                        ) : (
                            <button 
                                onClick={saveCategory}
                                className="flex items-center gap-2 bg-orange-500 text-white px-10 py-3 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 active:scale-95"
                            >
                                <Save size={18} />
                                <span>{editingId ? "Update Category" : "Save Category"}</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-12 font-sans selection:bg-orange-500 selection:text-white">
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    {view === "list" ? renderList() : renderEditor()}
                </AnimatePresence>
            </div>
        </div>
    );
}
