"use client";

import { useState } from "react";
import Image from "next/image";

type Project = {
    id: string;
    name: string;
    top: string;
    left: string;
};

const initialData: Project[] = [
    { id: "1", name: "Delhi", top: "22%", left: "48%" },
    { id: "2", name: "Lucknow", top: "28%", left: "55%" },
    { id: "3", name: "Mumbai", top: "50%", left: "30%" },
    { id: "4", name: "Bhopal", top: "45%", left: "48%" },
    { id: "5", name: "Hyderabad", top: "60%", left: "50%" },
    { id: "6", name: "Bengaluru", top: "70%", left: "45%" },
    { id: "7", name: "Chennai", top: "78%", left: "50%" },
    { id: "8", name: "Kolkata", top: "45%", left: "65%" },
];

export default function AdminProjectManager() {
    const [projects, setProjects] = useState<Project[]>(initialData);
    const [view, setView] = useState<"list" | "create">("list");
    const [step, setStep] = useState(1);

    // Form state
    const [formData, setFormData] = useState<Omit<Project, "id">>({
        name: "",
        top: "",
        left: "",
    });

    const nextStep = () => setStep((s) => Math.min(s + 1, 3));
    const prevStep = () => setStep((s) => Math.max(s - 1, 1));

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = () => {
        const newProject: Project = {
            id: Date.now().toString(),
            ...formData,
        };
        setProjects([...projects, newProject]);

        // Reset
        setFormData({ name: "", top: "", left: "" });
        setStep(1);
        setView("list");
    };

    const deleteProject = (id: string) => {
        setProjects(projects.filter((p) => p.id !== id));
    };

    const renderList = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-white">Project Locations</h1>
                <button
                    onClick={() => setView("create")}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition shadow-lg shadow-orange-500/20"
                >
                    + Add Project
                </button>
            </div>

            <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-950/50 border-b border-gray-800">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">City Name</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Coordinates (Top/Left)</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {projects.map((proj) => (
                            <tr key={proj.id} className="hover:bg-gray-800/50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-xl border border-gray-700">
                                            📍
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-200">{proj.name}</div>
                                            <div className="text-xs text-gray-500">ID: {proj.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-400">
                                        <span className="text-orange-400 font-medium">{proj.top}</span> / <span className="text-orange-400 font-medium">{proj.left}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">
                                        Active
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => deleteProject(proj.id)}
                                        className="text-red-400 hover:text-red-300 text-sm font-medium transition"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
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
                <h2 className="text-2xl font-bold text-white">Add Project Location</h2>
                <p className="text-gray-500 text-sm mt-1">Configure a new project marker on the map.</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center mb-8">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            step === s ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30" :
                            step > s ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-gray-800 text-gray-500"
                        }`}>
                            {step > s ? "✓" : s}
                        </div>
                        {s < 3 && (
                            <div className={`w-24 h-1 mx-2 rounded-full ${step > s ? "bg-green-500/20" : "bg-gray-800"}`} />
                        )}
                    </div>
                ))}
            </div>

            <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 shadow-xl">
                {step === 1 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">Step 1: City Details</h3>
                            <p className="text-sm text-gray-500 mb-6">Enter the name of the city where the project is located.</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">City Name</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="e.g., Ahmedabad"
                                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                            />
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">Step 2: Map Coordinates</h3>
                            <p className="text-sm text-gray-500 mb-6">Define the relative position of the marker on the India map.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Top (%)</label>
                                <input
                                    name="top"
                                    value={formData.top}
                                    onChange={handleInputChange}
                                    placeholder="e.g., 40%"
                                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Left (%)</label>
                                <input
                                    name="left"
                                    value={formData.left}
                                    onChange={handleInputChange}
                                    placeholder="e.g., 50%"
                                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                                />
                            </div>
                        </div>
                        <div className="bg-orange-500/5 border border-orange-500/20 rounded-xl p-4">
                            <p className="text-xs text-orange-400">
                                Tip: Start with values similar to existing projects (e.g., Delhi is 22% / 48%). Lower 'Top' values are more North, and lower 'Left' values are more West.
                            </p>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">Step 3: Review & Finalize</h3>
                            <p className="text-sm text-gray-500 mb-6">Review the project placement before publishing.</p>
                        </div>
                        <div className="bg-gray-950 rounded-xl border border-gray-800 p-6 space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="text-3xl">📍</div>
                                <div>
                                    <div className="text-sm text-gray-500">City Name</div>
                                    <div className="text-xl font-bold text-white">{formData.name || "Unnamed City"}</div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-800">
                                <div className="text-sm text-gray-500 mb-1">Position on Map</div>
                                <div className="text-lg text-orange-400 font-mono">
                                    Top: {formData.top || "0%"} | Left: {formData.left || "0%"}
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

                    {step < 3 ? (
                        <button
                            onClick={nextStep}
                            disabled={step === 1 && !formData.name}
                            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Continue
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            className="bg-green-500 hover:bg-green-600 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition shadow-lg shadow-green-500/20"
                        >
                            Publish Project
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
