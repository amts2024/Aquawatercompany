"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import React from "react";

interface EnquiryFormProps {
    title: string;
    onClose: () => void;
}

export default function EnquiryForm({ title, onClose }: EnquiryFormProps) {
    return (
        <div className="fixed inset-0 z-[100] bg-black/50 flex justify-center items-center p-4">
            <div className="bg-white p-6 rounded-xl w-full max-w-md relative shadow-2xl">
                <button 
                    onClick={onClose} 
                    className="absolute top-4 right-4 text-gray-500 hover:text-black focus:outline-none"
                    aria-label="Close"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <h2 className="text-xl font-bold mb-6 text-[#214842]">Enquiry for {title}</h2>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="Your Name" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="Your Phone Number" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Your Email" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="requirement">Requirement</Label>
                        <Select required>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Requirement" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="urgent">Urgent</SelectItem>
                                <SelectItem value="within_month">Within a month</SelectItem>
                                <SelectItem value="just_enquiring">Just enquiring</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button type="submit" className="w-full bg-[#214842] hover:bg-[#1a3834] text-white">
                        Submit
                    </Button>
                </form>
            </div>
        </div>
    );
}
