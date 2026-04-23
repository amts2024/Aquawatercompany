import Link from "next/link";
import React from "react";

export function Breadcrumb() {
    return (
        <nav className="w-full py-4 px-4 md:px-8 text-sm text-gray-500">
            <Link href="/" className="hover:text-[#214842] transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#214842] font-semibold">Product</span>
        </nav>
    );
}
