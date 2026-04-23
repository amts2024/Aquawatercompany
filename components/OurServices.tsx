"use client";

import { JSX } from "react";
import { Lightbulb, Users, Cpu, Wrench } from "lucide-react";

const services = [
    {
        title: "PROJECT\nENGINEERING",
        description: "Our total engineering solutions are from building layout to sourcing all equipment for your project. We together with our partners and associates help you size the right model and capacity for your plant, bringing together considerable experience to a single place.",
        icon: <Lightbulb size={46} strokeWidth={1.2} />
    },
    {
        title: "TECHNICAL\nASSISTANCE",
        description: "A dedicated team of qualified engineers are there to assist you at anytime, anywhere in the world through online or onsite intervention by highly skilled technicians and engineers. They ensure your plant runs smoothly and continuously.",
        icon: <Users size={46} strokeWidth={1.2} />
    },
    {
        title: "UPGRADES AND\nSPARE PARTS",
        description: "A team of engineers in the spares parts department and a huge inventory of ready original spares parts and technical upgrades to maintain and enhance your machine's operational efficiency.",
        icon: <Cpu size={46} strokeWidth={1.2} />
    },
    {
        title: "ANNUAL\nMAINTENANCE\nCONTRACT",
        description: "A team of engineers in the spares parts department and a huge inventory of ready original spares parts and technical upgrades to maintain and enhance your machine's operational efficiency.",
        icon: <Wrench size={46} strokeWidth={1.2} />
    }
];

export default function OurServices(): JSX.Element {
    return (
        <section className="py-16 bg-blue-50 w-full">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="mb-8 pl-4">
                    <h2 className="text-3xl md:text-[32px] text-[#0B1B3D] tracking-wide">
                        <span className="font-light">OUR</span> <span className="font-black">SERVICES</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100 border-t border-b border-gray-100">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="p-8 md:px-10 md:py-12 flex flex-col items-start bg-white"
                        >
                            <div className="text-[#FF6B00] mb-8">
                                {service.icon}
                            </div>
                            <h3 className="text-[#0B1B3D] text-[17px] font-bold mb-6 tracking-wide whitespace-pre-line leading-tight">
                                {service.title}
                            </h3>
                            <p className="text-[#6D7775] text-[14px] leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
