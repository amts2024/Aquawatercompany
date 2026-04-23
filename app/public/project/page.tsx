import Image from "next/image";
import CataloguePage from "../Catalogue/page";

const cities = [
    { name: "Delhi", top: "22%", left: "48%" },
    { name: "Lucknow", top: "28%", left: "55%" },
    { name: "Mumbai", top: "50%", left: "30%" },
    { name: "Bhopal", top: "45%", left: "48%" },
    { name: "Hyderabad", top: "60%", left: "50%" },
    { name: "Bengaluru", top: "70%", left: "45%" },
    { name: "Chennai", top: "78%", left: "50%" },
    { name: "Kolkata", top: "45%", left: "65%" },
];

export default function OurServices() {
    return (
        <>
            <section className="bg-[#eaf7f9] px-6 py-10">

                {/* Header */}
                <div className="flex items-center gap-4 mb-8">

                    <h1 className="text-3xl font-bold text-[#1b4f72]">OUR PROJECTS</h1>
                </div>

                {/* Content */}
                <div className="flex flex-col lg:flex-row gap-10 items-center">

                    {/* Left Image */}
                    <div className="flex-1">
                        <Image
                            src="/p1.png"
                            alt="Building"
                            width={500}
                            height={300}
                            className="rounded-lg shadow-md"
                        />
                    </div>

                    {/* Map Section */}
                    <div className="flex-1 relative w-full max-w-[600px]">

                        {/* India Map */}
                        <Image
                            src="/map.png"
                            alt="India Map"
                            width={600}
                            height={700}
                            className="w-full h-auto"
                        />

                        {/* City Markers */}
                        {cities.map((city, index) => (
                            <div
                                key={index}
                                className="absolute flex flex-col items-center text-xs font-semibold"
                                style={{ top: city.top, left: city.left }}
                            >
                                <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
                                <span className="mt-1 bg-white px-1 rounded shadow">
                                    {city.name}
                                </span>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
            <CataloguePage />
        </>
    );
}