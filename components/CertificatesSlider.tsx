// app/components/CertificatesSection.tsx

import Image from "next/image";
import Link from "next/link";

const certificates = [
    {
        src: "cc.png",
        alt: "Certificate 1"
    },
    {
        src: "cc.png",
        alt: "Certificate 2"
    },
    {
        src: "cc.png",
        alt: "Certificate 3"
    }
];

export default function CertificatesSlider() {
    return (
        <section className="container mx-auto py-16 bg-[#fafaf5] text-center px-4">
            <h2 className="text-4xl font-bold text-[#214842] mb-4">Certificates</h2>
            <p className="text-lg text-gray-600 mb-10">
                Our certificates guarantee our products&apos; highest quality and safety standards.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
                {certificates.map((cert, idx) => (
                    <div
                        key={idx}
                        className="bg-[#fafaf5] border border-gray-200 rounded-xl p-4 shadow-md"
                    >
                        <img
                            src={cert.src}
                            alt={cert.alt}
                            height={200}
                            className="rounded-md object-contain"
                        />
                    </div>
                ))}
            </div>





            <Link
                href="/public/why-trust-us/certificate"
                className="inline-block mt-10 bg-[#efc368] text-[#214842] hover:bg-[#e0b75c] text-lg font-semibold px-6 py-3 rounded-full shadow  transition"
            >
                View All Certificates
            </Link>
        </section>
    );
}
