"use client";

import { JSX } from "react";
import SocialFooter from "./SocialFooter";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import Link from "next/link";

export default function Footer(): JSX.Element {
    return (
        <>
            <footer className="bg-gray-900 text-gray-300 py-10 sm:py-12 mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-10">

                    {/* Logo / About */}
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-red-500">
                            Advance Life Aqua Pvt. Ltd.
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-gray-400">
                            Leading provider of water treatment and purification systems.
                            Delivering high-quality RO plants, softeners, and industrial solutions.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-white">
                            Quick Links
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-white">Home</Link></li>
                            <li><Link href="/public/about" className="hover:text-white">About</Link></li>
                            <li><Link href="/public/on-site-support" className="hover:text-white">Services</Link></li>
                            <li><Link href="/public/project" className="hover:text-white">Projects</Link></li>
                            <li><Link href="/public/contact" className="hover:text-white">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-white">
                            Our Services
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>RO Water Plants</li>
                            <li>Water Softening Systems</li>
                            <li>Industrial Filtration</li>
                            <li>Water Treatment Solutions</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-white">
                            Contact
                        </h3>

                        <p className="mt-4 flex items-start gap-2 text-sm">
                            <FiMapPin className="mt-1 text-blue-400" />
                            Office: F-21, Kantipuram Phase-1, Deva Road, Chinhat, Matiyari, Lucknow
                        </p>

                        <p className="mt-2 flex items-center gap-2 text-sm break-all">
                            <FiMail className="text-blue-400" />
                            advancelifeaqua33@gmail.com
                        </p>

                        <p className="mt-2 flex items-center gap-2 text-sm">
                            <FiPhone className="text-blue-400" />
                            7317557777, 9307911056
                        </p>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-gray-700 mt-8 pt-5 text-xs sm:text-sm text-gray-500 px-4 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p>
                        Developed by{" "}
                        <Link 
                            href="https://agniit.com" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                        >
                            agniit.com
                        </Link>
                    </p>
                    <p>© {new Date().getFullYear()} Advance Life Aqua Pvt. Ltd. All Rights Reserved.</p>
                </div>
            </footer>

            {/* Social Footer */}
            <SocialFooter />
        </>
    );
}