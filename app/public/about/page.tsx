import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="w-full">

            {/* 🔷 HERO SECTION */}
            <div className="relative h-[300px] w-full">
                <Image
                    src="/about2.png" // put your image in public folder
                    alt="About Banner"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0  flex flex-col items-center justify-center text-white">
                    <h1 className="text-4xl font-bold">About Us</h1>
                    <p className="text-sm mt-2">
                        Home / <span className="text-blue-400">About</span>
                    </p>
                </div>
            </div>

            {/* 🔷 COMPANY PROFILE */}
            <section className="bg-gray-100 py-12 px-6 md:px-16 text-center">
                <h2 className="text-xl font-semibold mb-6">Company Profile</h2>
                <p className="text-gray-700 leading-relaxed max-w-5xl mx-auto text-sm md:text-base">
                    Established in 1994, Advance Aqua Pvt. Ltd. is a trusted name in the
                    field of water purification and beverage plant manufacturing. With
                    over 25 years of experience, the company has been continuously
                    contributing to the growth of the Indian water and beverage industry
                    through innovation, technology, and quality-driven solutions.
                    <br />
                    <br />
                    We specialize in designing, manufacturing, installation, and servicing
                    of a wide range of systems including Reverse Osmosis (RO) Plants,
                    DM Plants, Softeners, UV Systems, and UF Purification Systems —
                    catering to both domestic and industrial applications.
                </p>
            </section>

            {/* 🔷 MISSION & EXPERTISE */}
            <section className="py-12 px-6 md:px-16 grid md:grid-cols-2 gap-10">

                {/* Mission */}
                <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        💧 Our Mission
                    </h3>

                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                        At Advance Aqua Pvt. Ltd., we believe that "Technology with Purity"
                        is the foundation of safe and healthy living.
                    </p>

                    <ul className="space-y-2 text-sm text-gray-700">
                        <li>✔ Customized Plant Solutions</li>
                        <li>✔ High Quality Components</li>
                        <li>✔ Sustainable Technology</li>
                    </ul>
                </div>

                {/* Expertise */}
                <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        💧 Our Expertise
                    </h3>

                    <ul className="space-y-2 text-sm text-gray-700">
                        <li>✔ RO Plants (Up to 100000 LPH)</li>
                        <li>✔ Automatic Filling Machines</li>
                        <li>✔ Chillers and Ozone Systems</li>
                        <li>✔ Juice & Beverage Processing</li>
                        <li>✔ Water & Wastewater Treatment</li>
                        <li>✔ Mineral Water Plants</li>
                    </ul>
                </div>

            </section>

            {/* 🔷 DIRECTOR MESSAGE */}
            <section className="bg-gray-100 py-12 px-6 md:px-16 text-center">
                <h2 className="text-lg font-semibold mb-6">
                    Message from the Managing Director
                </h2>

                <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                    <p className="text-gray-700 italic text-sm md:text-base">
                        “Our purpose is to provide top-quality machinery and purification
                        technology that ensures clean and safe water for everyone. At
                        Advance Aqua Pvt. Ltd., we fulfill every requirement of the beverage
                        plant and machinery industry under one roof — because we truly
                        believe in ‘Technology with Purity’.”
                    </p>

                    <p className="mt-4 font-semibold text-gray-800 text-sm">
                        – Mr. R. S. Pandey, Managing Director
                    </p>
                </div>
            </section>

        </div>
    );
}