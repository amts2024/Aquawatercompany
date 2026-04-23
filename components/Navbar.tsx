"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
    { label: "Home", href: "/" },
    {
        label: "About Us",
        href: "/public/about",
    },
    {
        label: "Categories",
        href: "/public/categories",
        highlight: true,
    },
    {
        label: "Products",
        href: "#",
        children: [
            { label: "RO Plant", href: "/public/product?id=ro-plant" },
            { label: "Automatic Filling Machine", href: "/public/product?id=automatic-filling-machine" },
            { label: "Blowing Machine", href: "/public/product?id=blowing-machine" },
            { label: "Shrink Machine", href: "/public/product?id=shrink-machine" },
            { label: "Labelling Machine", href: "/public/product?id=labelling-machine" },
            { label: "Water Softener Plant", href: "/public/product?id=water-softener" },
            { label: "DM Water Plant", href: "/public/product?id=dm-plant" },
            { label: "UV Sterilization System", href: "/public/product?id=uv-system" },
            { label: "Ozonator / Ozone Generator", href: "/public/product?id=ozonator" },
            { label: "ETP Plant", href: "/public/product?id=etp-plant" },
        ],
    },
    { label: "Complete Lines", href: "/public/Catalogue" },
    { label: "Spare Parts", href: "/public/spare-parts" },
    {
        label: "Services",
        href: "#",
        children: [
            { label: "On-site Support", href: "/public/on-site-support" },
            { label: "Technical Assistance", href: "/public/technical-assistance" },
        ],
    },
    { label: "Contact Us", href: "/public/contact" },
];

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    return (
        <nav className="bg-white sticky top-0 z-50 border-b-2 border-[#FF6B00] shadow-sm">
            <div className="container mx-auto px-4 flex justify-between items-center h-[72px]">

                {/* Logos Section */}
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Image
                            src="/logo.png"
                            alt="Company Logo"
                            width={900}
                            height={90}
                            className="object-contain h-12 w-auto"
                        />
                    </Link>



                    <Link href="/public/vr">
                        <Image
                            src="/logopani.png"
                            alt="Company Logo"
                            width={900}
                            height={90}
                            className="object-contain h-12 w-auto"
                        />
                    </Link>
                </div>

                {/* Desktop Nav Links */}
                <div className="hidden lg:flex items-center gap-1 text-[13.5px] font-medium text-[#222222]">
                    {navItems.map((item) =>
                        item.children ? (
                            <div
                                key={item.label}
                                className="relative"
                                onMouseEnter={() => setActiveDropdown(item.label)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <button
                                    className={`flex items-center gap-0.5 px-3 py-2 rounded transition-colors hover:text-[#FF6B00] ${item.highlight
                                        ? "text-[#FF6B00] border-b-2 border-[#FF6B00]"
                                        : ""
                                        }`}
                                >
                                    {item.label}
                                    <ChevronDown size={14} className="ml-0.5 mt-0.5" />
                                </button>
                                {activeDropdown === item.label && (
                                    <div className="absolute top-full left-0 bg-white border border-gray-100 shadow-lg py-1.5 z-50 min-w-[200px]">
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.label}
                                                href={child.href}
                                                className="block px-4 py-2 text-[13px] text-[#333] hover:bg-[#FF6B00] hover:text-white transition-colors"
                                            >
                                                {child.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="px-3 py-2 hover:text-[#FF6B00] transition-colors rounded"
                            >
                                {item.label}
                            </Link>
                        )
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-[#222] p-2"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1">
                    {navItems.map((item) =>
                        item.children ? (
                            <details key={item.label} className="group">
                                <summary className="flex justify-between items-center cursor-pointer py-2 font-medium text-[14px] text-[#222] hover:text-[#FF6B00]">
                                    {item.label}
                                    <ChevronDown size={15} className="group-open:rotate-180 transition-transform" />
                                </summary>
                                <div className="pl-4 pt-1 space-y-1">
                                    {item.children.map((child) => (
                                        <Link
                                            key={child.label}
                                            href={child.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="block py-1.5 text-[13px] text-[#555] hover:text-[#FF6B00]"
                                        >
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            </details>
                        ) : (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="block py-2 text-[14px] font-medium text-[#222] hover:text-[#FF6B00]"
                            >
                                {item.label}
                            </Link>
                        )
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
