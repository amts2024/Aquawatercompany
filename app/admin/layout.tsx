"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
    { href: "/admin", label: "Dashboard", icon: "📊", exact: true },
    { href: "/admin/categories", label: "Categories", icon: "📂", exact: false },
    { href: "/admin/product", label: "Products", icon: "📦", exact: false },
    { href: "/admin/spare-part", label: "Spare Parts", icon: "🔧", exact: false },
    { href: "/admin/project", label: "Projects", icon: "📍", exact: false },
    { href: "/admin/enquiry", label: "Enquiries", icon: "📩", exact: false },
];

function AdminSidebar({ onClose }: { onClose?: () => void }) {
    const pathname = usePathname();
    return (
        <aside className="flex flex-col h-full bg-gray-900 border-r border-gray-800 w-64 shrink-0">
            {/* Brand */}
            <div className="px-6 py-5 border-b border-gray-800 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-orange-500/30 shrink-0">
                    A
                </div>
                <div>
                    <p className="text-white font-bold text-sm leading-none">Advancelife</p>
                    <p className="text-gray-400 text-xs mt-0.5">Admin Panel</p>
                </div>
                {onClose && (
                    <button onClick={onClose} className="ml-auto text-gray-500 hover:text-white">✕</button>
                )}
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {navLinks.map((link) => {
                    const active = link.exact
                        ? pathname === link.href
                        : pathname.startsWith(link.href) && link.href !== "/admin";
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={onClose}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                                active
                                    ? "bg-orange-500/15 text-orange-400 border border-orange-500/20"
                                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                            }`}
                        >
                            <span className="text-base">{link.icon}</span>
                            {link.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="px-4 py-4 border-t border-gray-800">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition"
                >
                    <span>🌐</span> View Website
                </Link>
            </div>
        </aside>
    );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();

    const currentPage = navLinks.find((l) =>
        l.exact ? pathname === l.href : pathname.startsWith(l.href) && l.href !== "/admin"
    );

    return (
        <div className="flex h-screen bg-gray-950 overflow-hidden">
            {/* Desktop Sidebar */}
            <div className="hidden md:flex">
                <AdminSidebar />
            </div>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 flex md:hidden">
                    <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
                    <div className="relative z-10">
                        <AdminSidebar onClose={() => setSidebarOpen(false)} />
                    </div>
                </div>
            )}

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Header */}
                <header className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center gap-4 shrink-0">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="md:hidden text-gray-400 hover:text-white"
                    >
                        ☰
                    </button>
                    <div>
                        <h1 className="text-white font-semibold text-base">
                            {currentPage?.label ?? "Admin"}
                        </h1>
                        <p className="text-gray-500 text-xs">Manage your content</p>
                    </div>
                    <div className="ml-auto flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white text-xs font-bold">
                            AD
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
