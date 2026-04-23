import React from "react";
import { Droplets, Zap, Factory, Box, ClipboardList, Settings } from "lucide-react";
import { ProductId } from "@/lib/productData";

export const categories = [
    {
        id: "ro-plant" as ProductId,
        title: "RO Plants",
        icon: <Droplets className="w-6 h-6" />,
        image: "/product/p3.jpeg",
        description: "Industrial & Domestic Reverse Osmosis systems for pure water production.",
        count: "8+ Models"
    },
    {
        id: "automatic-filling-machine" as ProductId,
        title: "Filling Machines",
        icon: <Zap className="w-6 h-6" />,
        image: "/product/p12.jpeg",
        description: "High-speed automatic washing, filling, and capping monoblocks.",
        count: "18-200 BPM"
    },
    {
        id: "blowing-machine" as ProductId,
        title: "Blowing Machines",
        icon: <Factory className="w-6 h-6" />,
        image: "/product/p13.jpeg",
        description: "PET bottle blowing solutions from semi-auto to fully automatic rotary systems.",
        count: "2-6 Cavity"
    },
    {
        id: "shrink-machine" as ProductId,
        title: "Shrink Mapping",
        icon: <Box className="w-6 h-6" />,
        image: "/product/image copy 9.png",
        description: "Secure secondary packaging with single or multi-track shrink wrapping.",
        count: "Servo Base"
    },
    {
        id: "labelling-machine" as ProductId,
        title: "Labelling Machines",
        icon: <ClipboardList className="w-6 h-6" />,
        image: "/product/image copy 11.png",
        description: "Precision labelling for round, square, and flat bottles with servo tech.",
        count: "High Precision"
    },
    {
        id: "water-softener" as ProductId,
        title: "Water Softeners",
        icon: <Droplets className="w-6 h-6" />,
        image: "/product/p6.jpeg",
        description: "Ion exchange systems for hardness removal in industrial applications.",
        count: "Automatic"
    },
    {
        id: "dm-plant" as ProductId,
        title: "DM Plants",
        icon: <Droplets className="w-6 h-6" />,
        image: "/product/p8.jpeg",
        description: "Demineralization plants for ultra-pure water in specialized industries.",
        count: "Ultra Pure"
    },
    {
        id: "etp-plant" as ProductId,
        title: "ETP Plants",
        icon: <Settings className="w-6 h-6" />,
        image: "/product/p16.jpeg",
        description: "Comprehensive effluent treatment solutions for environmental compliance.",
        count: "Custom Built"
    }
];
