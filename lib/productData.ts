export type Product = {
    title: string;
    description: string;
    sliderImages: string[];
    images: string[];
    points: string[];
    keyFeatures: string[];
    Customization: string;
};

export const productData: Record<string, Product> = {
    "ro-plant": {
        title: "Reverse Osmosis (RO) Plant",
        description:
            "Advancelife Aqua Pvt. Ltd. manufactures state-of-the-art Reverse Osmosis Plants ranging from 500 LPH to 20,000 LPH. Our RO systems are engineered to deliver consistently pure water by removing dissolved salts, heavy metals, bacteria, and organic contaminants — meeting both domestic and industrial water quality standards.",
        sliderImages: [
            "/product/p3.jpeg",
            "/product/p4.jpeg",
            "/product/p5.jpeg",
            "/product/image.png",
            "/product/image copy.png",
            "/product/image copy 2.png",
        ],
        images: [
            "/product/p3.jpeg",
            "/product/p4.jpeg",
            "/product/p5.jpeg",
        ],
        points: [
            "Capacities: 500, 1000, 2000, 3000, 4000, 5000, 6000, 8000 LPH",
            "High Capacity: 12,000 to 20,000 LPH",
            "Automation Grade: Fully Automatic / Semi-Automatic",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "High-grade SS316 / FRP pressure vessels and membranes",
            "Automatic flush and backwash cycle for membrane longevity",
            "TDS controller with online monitoring display",
            "Pre-treatment: multi-grade sand filter, activated carbon filter, softener",
            "Auto-start / auto-stop with high-pressure cutoff protection",
            "Energy-efficient high pressure pumps with stainless impellers",
            "Compact skid-mounted design for easy installation",
        ],
        Customization:
            "Our RO plants are fully customizable for capacity, inlet water quality, and output TDS requirements. We design systems for brackish water, borewell, municipal supply, and seawater applications — with options for UV sterilization, ozonation, and remineralization.",
    },

    "water-softener": {
        title: "Water Softener Plant",
        description:
            "Advancelife Aqua's water softener plants use ion exchange technology to remove calcium and magnesium hardness from water. Ideal for boilers, cooling towers, laundries, and textile industries, our softeners deliver consistent soft water output while reducing scale formation and extending equipment life.",
        sliderImages: [
            "/product/p6.jpeg",
            "/product/p7.jpeg",
            "/product/image copy 3.png",
            "/product/image copy 4.png",
        ],
        images: [
            "/product/p6.jpeg",
            "/product/p7.jpeg",
            "/product/image copy 3.png",
        ],
        points: [
            "Capacity: 500 LPH to 50,000 LPH",
            "Type: Automatic Multi-Valve / Manual",
            "Resin: Cation Exchange Resin (Food Grade Available)",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "High-capacity cation exchange resin for maximum hardness removal",
            "Automatic regeneration with time/volume-based programmable valve",
            "FRP / MS rubber-lined pressure vessel",
            "Reduces scale deposits in boilers, heat exchangers and pipelines",
            "Minimal pressure drop across the vessel",
            "Easy salt loading and brine tank management",
            "Available with digital hardness monitoring",
        ],
        Customization:
            "We customize softener systems based on inlet hardness, flow rate, and regeneration frequency. Duplex systems with uninterrupted 24/7 soft water supply are available for large industrial applications.",
    },

    "dm-plant": {
        title: "DM (Demineralized) Water Plant",
        description:
            "Advancelife Aqua's DM Water Plants produce ultra-pure demineralized water by removing all dissolved mineral salts using mixed bed or two-bed ion exchange technology. Widely used in pharmaceutical, power, chemical, and electronics industries where conductivity-zero water is required.",
        sliderImages: [
            "/product/p8.jpeg",
            "/product/p9.jpeg",
            "/product/image copy 5.png",
            "/product/image copy 6.png",
        ],
        images: [
            "/product/p8.jpeg",
            "/product/p9.jpeg",
            "/product/image copy 5.png",
        ],
        points: [
            "Capacity: 100 LPH to 20,000 LPH",
            "Output Conductivity: < 0.1 µS/cm (Mixed Bed)",
            "Automation Grade: Manual / Semi-Automatic / Automatic",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "Two-bed or mixed-bed ion exchange configuration",
            "Cation (SAC) and anion (SBA/WBA) exchange resins",
            "Complete demineralization — removes all dissolved salts",
            "Online conductivity monitoring and regeneration alert",
            "Food-grade resin option available",
            "Regenerated with HCl and NaOH — cost effective",
            "FRP vessels with high-pressure rating",
        ],
        Customization:
            "DM plants can be configured to meet specific conductivity and silica targets. We offer polishing mixed-bed units, degassers, and CO₂ removal towers as add-on stages for pharmaceutical-grade water production.",
    },

    "uv-system": {
        title: "UV Water Sterilization System",
        description:
            "Our UV sterilization systems use germicidal ultraviolet light (254 nm) to inactivate bacteria, viruses, and microorganisms in water without any chemicals. Advancelife Aqua's UV systems are available in single-lamp and multi-lamp configurations for drinking water, food processing, beverage plants, and aquaculture.",
        sliderImages: [
            "/product/p10.jpeg",
            "/product/p11.jpeg",
            "/product/image copy 7.png",
            "/product/image copy 8.png",
        ],
        images: [
            "/product/p10.jpeg",
            "/product/p11.jpeg",
            "/product/image copy 7.png",
        ],
        points: [
            "Capacity: 100 LPH to 50,000 LPH",
            "UV Dose: ≥ 30 mJ/cm² (WHO standard)",
            "Lamp Life: 9,000+ hours",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "254 nm germicidal UV-C lamp for maximum disinfection efficiency",
            "SS304 / SS316 reactor chamber for corrosion resistance",
            "Lamp replacement indicator and hour meter",
            "No chemical addition — safe for drinking water",
            "Transparent quartz sleeve for maximum UV transmission",
            "Inactivates 99.99% of bacteria, viruses, and cysts",
            "Low operating cost and energy consumption",
        ],
        Customization:
            "UV systems can be supplied as standalone units or integrated into complete RO / water treatment lines. We offer high-intensity UV reactors for high-turbidity water, with automatic wiper systems for continuous operation.",
    },

    "automatic-filling-machine": {
        title: "Automatic Bottle Filling Machine",
        description:
            "Advancelife Aqua manufactures fully automatic bottle washing, filling, and capping (3-in-1) machines for mineral water, packaged drinking water, and beverage plants. Our filling lines are built for high-speed, hygienic, and accurate bottle filling — from 18 BPM to 200 BPM capacities.",
        sliderImages: [
            "/product/image copy 2.png",
            "/product/p13.jpeg",
            "/product/image copy 9.png",
            "/product/image copy 10.png",
        ],
        images: [
            "/product/p12.jpeg",
            "/product/p13.jpeg",
            "/product/image copy 9.png",
        ],
        points: [
            "Speed Range: 18, 24, 30, 40, 60, 90, 120, 200 BPM",
            "Bottle Size: 200 ml to 20 Ltr",
            "Type: 3-in-1 Monoblock (Wash, Fill, Cap)",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "Fully automatic 3-in-1 rinsing, filling, and capping monoblock",
            "SS304 / SS316 contact parts for food-safety compliance",
            "PLC-controlled with HMI touchscreen operation",
            "No-bottle no-fill, no-bottle no-cap safety mechanism",
            "Servo-driven capping head for precise torque application",
            "Gravity / isobaric / counter-pressure filling options",
            "Compatible with PET, glass, HDPE, and polycarbonate bottles",
        ],
        Customization:
            "Filling lines can be configured for still water, carbonated beverages, juice, edible oil, and chemicals. We offer complete turnkey beverage plants with labelling, shrink-wrapping, date coding, and conveyors.",
    },

    "ozonator": {
        title: "Ozonator / Ozone Generator",
        description:
            "Advancelife Aqua's ozone generators produce ozone (O₃) on-site from air or oxygen to disinfect water, bottling lines, and storage tanks. Ozone is 3,000× more powerful than chlorine as a disinfectant and leaves no harmful residuals — making it the gold standard for mineral water plant sanitation.",
        sliderImages: [
            "/product/p14 (2).jpeg",
            "/product/p15.jpeg",
            "/product/image copy 11.png",
            "/product/image copy 12.png",
        ],
        images: [
            "/product/p14 (2).jpeg",
            "/product/p15.jpeg",
            "/product/image copy 11.png",
        ],
        points: [
            "Ozone Output: 1 g/hr to 200 g/hr",
            "Feed Gas: Ambient Air / Pure Oxygen",
            "Application: Water, Air, and Surface Disinfection",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "Corona discharge technology for stable ozone concentration",
            "Integrated air dryer/desiccant for consistent ozone generation",
            "Stainless steel cell electrode — long service life",
            "Ozone concentration display with automatic control",
            "Timer-based or flow-proportional dosing",
            "Safe auto-shutoff with ozone leak detection alarm",
            "Suitable for mineral water, brewery, pharmaceutical, and cold storage",
        ],
        Customization:
            "Ozonation systems can be integrated with diffuser stones, venturi injectors, or ozone contact tanks to achieve required CT values. We offer both air-cooled and water-cooled models with remote monitoring options.",
    },

    "etp-plant": {
        title: "Effluent Treatment Plant (ETP)",
        description:
            "Advancelife Aqua designs and installs fully automatic Effluent Treatment Plants for industrial wastewater, textile effluent, dairy waste, and food processing plants. Our ETP systems comply with CPCB / SPCB norms and deliver treated effluent suitable for safe discharge or recycling.",
        sliderImages: [
            "/product/p16.jpeg",
            "/product/p17.jpeg",
            "/product/image copy 13.png",
        ],
        images: [
            "/product/p16.jpeg",
            "/product/p17.jpeg",
            "/product/image copy 13.png",
        ],
        points: [
            "Capacity: 1 KLD to 500 KLD",
            "Process: Physical, Chemical & Biological Treatment",
            "Output: Meets CPCB / State PCB discharge norms",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "Primary treatment: screening, equalization, and oil/grease removal",
            "Chemical treatment: coagulation, flocculation, and clarification",
            "Biological treatment: activated sludge / MBBR / SBR process",
            "Secondary clarifier and sludge dewatering system",
            "Tertiary treatment: sand filter, activated carbon, UV / RO polishing",
            "PLC-based automation with SCADA monitoring",
            "Complete civil and mechanical engineering supply",
        ],
        Customization:
            "ETP systems are designed after detailed inlet-quality analysis and regulatory norms. We offer zero-liquid-discharge (ZLD) solutions with evaporators and crystallizers for industries requiring complete water recycling.",
    },
    "blowing-machine": {
        title: "Blowing Machine",
        description:
            "Advancelife Aqua provides high-performance PET bottle blowing machines, ranging from semi-automatic to fully automatic systems with advanced loader and unloader options. Our machines ensure uniform bottle quality, high energy efficiency, and low maintenance costs for various production scales.",
        sliderImages: [
            "/product/p13.jpeg",
            "/product/image copy 10.png",
        ],
        images: [
            "/product/p13.jpeg",
            "/product/image copy 10.png",
        ],
        points: [
            "Types: 2 Cavity, 4 Cavity, 6 Cavity",
            "Operation: Semi-Automatic / Fully Automatic",
            "Special: Rotary Base Blowing Machine available",
            "Features: Hand feeder auto drop options",
        ],
        keyFeatures: [
            "Energy-efficient infrared heaters for uniform preform heating",
            "High-pressure blowing system for precise bottle forming",
            "PLC control system with user-friendly HMI",
            "Pneumatic components from reputed brands",
            "Safe operation with alarm systems for bottle jamming or air pressure drop",
            "Quick mold changeover design",
            "Integrated loader and unloader for fully automatic models",
        ],
        Customization:
            "Blowing machines can be customized based on bottle size (up to 20L), production speed (BPM), and automation level. We offer both linear and rotary blowing solutions for carbonated and non-carbonated applications.",
    },
    "shrink-machine": {
        title: "Shrink Mapping / Wrapping Machine",
        description:
            "Our shrink wrapping machines are designed for secure and aesthetic secondary packaging of bottles and jars. Available in semi-automatic and fully automatic configurations, these machines provide consistent shrink results using high-quality heating tunnels and synchronized conveyor systems.",
        sliderImages: [
            "/product/image copy 9.png",
            "/product/p15.jpeg",
        ],
        images: [
            "/product/image copy 9.png",
            "/product/p15.jpeg",
        ],
        points: [
            "Configuration: Single Track / 4 Track",
            "Base: Servo Base options for high precision",
            "Operation: Semi-Automatic / Fully Automatic",
            "Country of Origin: India",
        ],
        keyFeatures: [
            "Precise temperature control for different film types (LDPE/PVC/POF)",
            "Sturdy conveyor system with speed regulation",
            "High-efficiency blower for uniform hot air distribution",
            "Compact design with heavy-duty construction",
            "Automatic grouping and film cutting for fully automatic models",
            "Energy-efficient heating tunnel with high-grade insulation",
            "Easy integration with existing filling and labelling lines",
        ],
        Customization:
            "We offer custom tracks (Single, Double, or 4 Track) and servo-driven versions for high-speed production lines. Tunnels can be sized based on pack dimensions and required throughput.",
    },
    "labelling-machine": {
        title: "Industrial Labelling Machine",
        description:
            "Advancelife Aqua offers high-precision labelling machines for square, round, and flat bottles. Featuring advanced servo-driven technology, our labelling systems ensure perfect label placement with minimal wastage and high operational speeds.",
        sliderImages: [
            "/product/image copy 11.png",
            "/product/p14 (2).jpeg",
        ],
        images: [
            "/product/image copy 11.png",
            "/product/p14 (2).jpeg",
        ],
        points: [
            "Types: Square, Round, Double Star",
            "Technology: Servo Base driven for high precision",
            "Capacity: High speed synchronized operation",
            "Compatibility: PET, Glass, HDPE bottles",
        ],
        keyFeatures: [
            "Advanced PLC and servo motor control for high accuracy",
            "Synchronized conveyor and label dispenser speed",
            "Stainless steel construction for hygiene and durability",
            "Optical sensors for precise label detection",
            "Adjustable for various bottle sizes without extensive tool changes",
            "No-bottle no-label safety feature",
            "Compatible with wrap-around, front-and-back, and top labelling",
        ],
        Customization:
            "Machines can be configured for specific bottle shapes like square or round, with options for servo-driven bases for maximum consistency. Double Star labelling units are available for specialized applications.",
    },
} as const;

export type ProductId = keyof typeof productData;
