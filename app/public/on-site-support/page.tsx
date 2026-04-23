import Image from "next/image";
import { JSX } from "react";

export default function OnSiteSupportPage(): JSX.Element {
    return (
        <div className="w-full bg-white">
            {/* Header Section - brown/dark orange background with centered title */}
            <div className="w-full bg-[#8B3A10] py-24 px-4 text-center">
                <h1 className="text-4xl md:text-[42px] font-semibold text-white tracking-wide">
                    On-site Support
                </h1>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16">

                {/* Two-Column: Image + Text */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-10">
                    {/* Image */}
                    <div className="w-full relative aspect-[4/3] overflow-hidden shadow-sm border border-gray-100">
                        <Image
                            src="/p2.png"
                            alt="On-site Support Warehouse"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                    {/* Right Side Text */}
                    <div className="flex flex-col text-[#333333] text-[14px] leading-relaxed space-y-4">
                        <p>
                            Swaraj clients can benefit from the Customer Service Centre (CSC) assistance, which provides personalized solutions for on-site and on-line technical assistance, accurately studied in order to:
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-[14px]">
                            <li>PLAN</li>
                            <li>SOLVE</li>
                            <li>MAINTAIN</li>
                            <li>ENHANCE</li>
                        </ul>
                        <p>
                            the efficiency and performance of the systems supplied, during their entire life cycle.
                        </p>
                        <p>
                            The integrated activities of after-sales support offered by Swaraj have been conceived in accordance with the principles of Product Life Cycle Management and allow to assess in cooperation with the machine&apos;s end user the technical interventions to be carried out in order to prevent the equipment&apos;s efficiency decline and to maintain a high level of:
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-[14px]">
                            <li>Operating flexibility;</li>
                            <li>Energy saving;</li>
                            <li>Reduction of the total cost of ownership (TCO);</li>
                            <li>Cost-effectiveness of the equity invested (ROI).</li>
                        </ul>
                    </div>
                </div>

                {/* Full Width Bottom Text */}
                <div className="w-full text-[#444444] text-[14px] leading-relaxed space-y-4">
                    <p>
                        Swaraj technical staff is at customers&apos; disposal wherever in the world to quickly and effectively provide technical support and consultancy.
                    </p>
                    <p>
                        The Customer Service Center of Swaraj avails itself of travelling field service engineers speaking various languages and boasting a proven practice in the mechanical, electrical and electronic domains:
                    </p>
                    <p>
                        <strong>Technical problem-solving interventions:</strong> In case the problem arisen on the machine cannot be solved through on-line support, Swaraj travelling field engineers are ready to intervene personally at the customer&apos;s factory in the shortest possible time, in order to quickly restore the machine.
                    </p>
                    <p>
                        <strong>Planned maintenance interventions:</strong> Swaraj travelling field engineers are also available to carry out planned maintenance interventions, be it ordinary or extraordinary, in order to ensure the machine&apos;s perfect running and efficiency conditions during its entire life cycle.
                    </p>
                    <p>
                        <strong>Machine updating interventions:</strong> Should the end user wish to widen the machine&apos;s functions or add new applications to it, Swaraj Customer Service Centre provides skilled personnel with proven ability and experience to rapidly carry out mechanical or electronic updating operations and to minimize the impact of their work on the factory&apos;s production schedule.
                    </p>
                </div>
            </div>
        </div>
    );
}
