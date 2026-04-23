"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSpareParts, createSparePart, deleteSparePart } from "@/redux/slices/sparePartSlice";
import { RootState, AppDispatch } from "@/redux/store";

type SparePartItem = { _id?: string; id?: string; name: string; desc: string; image?: string };
type SparePartCategory = { _id?: string; slug?: string; category: string; icon: string; items: SparePartItem[] };

export default function AdminSparePartsManager() {
    const dispatch = useDispatch<AppDispatch>();
    const { items: categories, status } = useSelector((state: RootState) => state.sparePart);

    useEffect(() => {
        dispatch(fetchSpareParts());
    }, [dispatch]);
    
    // View state: 'list' | 'create'
    const [view, setView] = useState<"list" | "create">("list");
    
    // Wizard state
    const [step, setStep] = useState(1);
    
    // Helper for unique IDs
    const generateId = () => Math.random().toString(36).substr(2, 9);

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            try {
                await dispatch(deleteSparePart(id)).unwrap();
            } catch (error) {
                alert("Failed to delete category.");
            }
        }
    };

    // Form state
    const [formData, setFormData] = useState<Omit<SparePartCategory, "_id">>({
        category: "",
        icon: "",
        items: [{ id: generateId(), name: "", desc: "", image: "" }]
    });

    // Handle Wizard Next/Back
    const nextStep = () => setStep(s => Math.min(s + 1, 4));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    // Form handlers
    const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleItemChange = (index: number, field: keyof SparePartItem, value: string) => {
        const newItems = [...formData.items];
        newItems[index] = { ...newItems[index], [field]: value };
        setFormData({ ...formData, items: newItems });
    };

    const addItem = () => {
        setFormData({
            ...formData,
            items: [...formData.items, { id: generateId(), name: "", desc: "", image: "" }]
        });
    };

    const removeItem = (index: number) => {
        const newItems = formData.items.filter((_, i) => i !== index);
        setFormData({ ...formData, items: newItems });
    };

    const handleSubmit = async () => {
        const slug = formData.category.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        
        // Remove local UI ids before sending to API
        const itemsToSubmit = formData.items.map(({ id, ...rest }) => rest);
        
        try {
            await dispatch(createSparePart({ ...formData, items: itemsToSubmit, slug })).unwrap();
            alert("Success! Spare part category added.");
            
            // Reset form and go back to list
            setFormData({
                category: "",
                icon: "",
                items: [{ id: generateId(), name: "", desc: "", image: "" }]
            });
            setStep(1);
            setView("list");
        } catch (error: any) {
            alert(`Error: ${error || 'Failed to add category. Please check all fields.'}`);
        }
    };

    const renderList = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-white">Spare Parts Categories</h1>
                <button 
                    onClick={() => setView("create")}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition shadow-lg shadow-orange-500/20"
                >
                    + Add Category
                </button>
            </div>

            <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-950/50 border-b border-gray-800">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Parts Count</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {Array.isArray(categories) && categories.map((cat: SparePartCategory, idx: number) => (
                            <tr key={cat._id || `cat-${idx}`} className="hover:bg-gray-800/50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-xl border border-gray-700">
                                            {cat.icon || "🔧"}
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-200">{cat.category}</div>
                                            <div className="text-xs text-gray-500">ID: {cat._id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-400">
                                        <span className="text-orange-400 font-medium">{cat.items.length}</span> parts listed
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">
                                        Active
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-white text-sm font-medium transition mr-4">
                                        Edit
                                    </button>
                                    <button 
                                        onClick={() => cat._id && handleDelete(cat._id)}
                                        className="text-red-400 hover:text-red-300 text-sm font-medium transition"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                                    No spare parts categories found. Add your first one!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderWizard = () => (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <button 
                    onClick={() => { setView("list"); setStep(1); }}
                    className="text-gray-400 hover:text-white flex items-center gap-2 transition text-sm mb-4"
                >
                    ← Back to List
                </button>
                <h2 className="text-2xl font-bold text-white">Create Spare Parts Category</h2>
                <p className="text-gray-500 text-sm mt-1">Follow the steps to configure your spare parts inventory.</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center mb-8">
                {[1, 2, 3, 4].map((s) => (
                    <div key={`step-${s}`} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            step === s ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30" : 
                            step > s ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-gray-800 text-gray-500"
                        }`}>
                            {step > s ? "✓" : s}
                        </div>
                        {s < 4 && (
                            <div className={`w-16 h-1 mx-2 rounded-full ${step > s ? "bg-green-500/20" : "bg-gray-800"}`} />
                        )}
                    </div>
                ))}
            </div>

            <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 shadow-xl">
                {step === 1 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">Step 1: Category Details</h3>
                            <p className="text-sm text-gray-500 mb-6">Define the main category grouping for your spare parts.</p>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Category Name</label>
                                <input
                                    name="category"
                                    value={formData.category}
                                    onChange={handleCategoryChange}
                                    placeholder="e.g., RO Pumps & Motors"
                                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Icon (Emoji)</label>
                                <input
                                    name="icon"
                                    value={formData.icon}
                                    onChange={handleCategoryChange}
                                    placeholder="e.g., ⚙️"
                                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-1">Step 2: Add Parts</h3>
                                <p className="text-sm text-gray-500">List all the spare parts available in this category.</p>
                            </div>
                            <button 
                                onClick={addItem}
                                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition border border-gray-700"
                            >
                                + Add Row
                            </button>
                        </div>
                        
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {formData.items.map((item, index) => (
                                <div key={item.id || `item-row-${index}`} className="flex gap-4 items-start bg-gray-950/50 p-4 rounded-xl border border-gray-800">
                                    <div className="flex-1 space-y-4">
                                        <div>
                                            <input
                                                placeholder="Part Name (e.g., 100 GPD Pump)"
                                                value={item.name}
                                                onChange={(e) => handleItemChange(index, "name", e.target.value)}
                                                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-orange-500 transition"
                                            />
                                        </div>
                                        <div>
                                            <input
                                                placeholder="Description / Specs"
                                                value={item.desc}
                                                onChange={(e) => handleItemChange(index, "desc", e.target.value)}
                                                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-orange-500 transition"
                                            />
                                        </div>
                                    </div>
                                    {formData.items.length > 1 && (
                                        <button 
                                            onClick={() => removeItem(index)}
                                            className="text-gray-500 hover:text-red-400 mt-2 p-2 transition"
                                            title="Delete Part"
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">Step 3: Part Images</h3>
                            <p className="text-sm text-gray-500 mb-6">Add image URLs for each part to help identification.</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                            {formData.items.map((item, index) => (
                                <div key={item.id || `item-img-${index}`} className="bg-gray-950/50 p-4 rounded-xl border border-gray-800 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-bold text-orange-500 truncate">{item.name || "Unnamed Part"}</h4>
                                        <span className="text-[10px] text-gray-600 uppercase font-mono">ID: {item.id ? item.id.slice(-4) : "NEW"}</span>
                                    </div>
                                    
                                    <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden border border-gray-800">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="flex flex-col items-center gap-2 text-gray-700">
                                                <span className="text-2xl">🖼️</span>
                                                <span className="text-[10px]">No image preview</span>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <input
                                        placeholder="Paste image URL here..."
                                        value={item.image || ""}
                                        onChange={(e) => handleItemChange(index, "image", e.target.value)}
                                        className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-orange-500 transition"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">Step 4: Review & Finalize</h3>
                            <p className="text-sm text-gray-500 mb-6">Review your category details before saving.</p>
                        </div>
                        
                        <div className="bg-gray-950 rounded-xl border border-gray-800 p-6 space-y-4">
                            <div className="flex items-center gap-4 pb-4 border-b border-gray-800">
                                <div className="text-4xl">{formData.icon || "📄"}</div>
                                <div>
                                    <div className="text-sm text-gray-500">Category Name</div>
                                    <div className="text-xl font-bold text-white">{formData.category || "Unnamed Category"}</div>
                                </div>
                            </div>
                            
                            <div>
                                <div className="text-sm text-gray-500 mb-3">Included Parts ({formData.items.length})</div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {formData.items.map((item, i) => (
                                        <div key={item.id || `rev-item-${i}`} className="flex items-center gap-3 bg-gray-900/40 p-2.5 rounded-lg border border-gray-800/50">
                                            <div className="w-10 h-10 rounded bg-gray-800 flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-700">
                                                {item.image ? (
                                                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-xs">🔧</span>
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <div className="text-gray-300 font-medium text-xs truncate">{item.name || "Unnamed part"}</div>
                                                <div className="text-gray-500 text-[10px] truncate">{item.desc || "No description"}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer Actions */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-800">
                    <button
                        onClick={prevStep}
                        disabled={step === 1}
                        className={`px-6 py-2.5 rounded-xl text-sm font-medium transition ${
                            step === 1 ? "opacity-0 cursor-default" : "bg-gray-800 hover:bg-gray-700 text-white"
                        }`}
                    >
                        Back
                    </button>
                    
                    {step < 4 ? (
                        <button
                            onClick={nextStep}
                            disabled={(step === 1 && !formData.category) || (step === 2 && formData.items.some(i => !i.name))}
                            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Continue
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            className="bg-green-500 hover:bg-green-600 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition shadow-lg shadow-green-500/20"
                        >
                            Publish Category
                        </button>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="p-8">
            {view === "list" ? renderList() : renderWizard()}
        </div>
    );
}