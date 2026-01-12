"use client";

import { motion } from "framer-motion";
import { Globe, RefreshCw, Hexagon, Infinity as InfinityIcon, Award, Layers, Radio } from "lucide-react";

// The specific list from the user's reference image
const partners = [
    "Policy Hub",
    "UNECE",
    "Worldly",
    "CIRPASS",
    "GS1",
    "Open Apparel Registry",
    "Sustainable Apparel Coalition",
    "Textile Exchange",
    "Sustainable Markets Initiative",
    "ASI"
];

const LogoRenderer = ({ name }: { name: string }) => {
    switch (name) {
        case "ASI":
            return (
                <div className="flex items-center gap-2 text-[#0057b8]">
                    <div className="bg-[#0057b8] text-white font-black text-xl px-2 py-1 rounded">ASI</div>
                    <div className="flex flex-col leading-none text-gray-600">
                        <span className="font-bold text-[10px] uppercase tracking-wide">Aluminium</span>
                        <span className="font-bold text-[10px] uppercase tracking-wide">Stewardship</span>
                        <span className="font-bold text-[10px] uppercase tracking-wide">Initiative</span>
                    </div>
                </div>
            );
        case "Policy Hub":
            return (
                <div className="flex items-center gap-2 text-black group">
                    <div className="flex flex-col border-l-4 border-black pl-2 py-0.5 leading-none transition-colors group-hover:border-blue-600">
                        <span className="font-bold text-lg tracking-tight uppercase">Policy</span>
                        <span className="font-bold text-lg tracking-tight uppercase">Hub</span>
                    </div>
                    <span className="text-[0.6rem] leading-tight font-medium max-w-[80px] text-gray-400">circularity for apparel and footwear</span>
                </div>
            );
        case "UNECE":
            return (
                <div className="flex items-center gap-2 text-[#009ee3]">
                    <Globe className="w-8 h-8 stroke-[1.5]" />
                    <span className="font-black text-2xl tracking-wide">UNECE</span>
                </div>
            );
        case "Worldly":
            return (
                <div className="flex items-center pb-2">
                    <span className="font-bold text-3xl tracking-tight text-[#ff3300]">world</span>
                    <span className="font-light text-3xl tracking-tight text-[#ff3300]">ly</span>
                </div>
            );
        case "CIRPASS":
            return (
                <div className="flex items-center gap-1 text-[#007f73]">
                    <div className="relative w-8 h-8">
                        <RefreshCw className="w-full h-full stroke-[2.5]" />
                    </div>
                    <span className="font-extrabold text-xl tracking-tighter text-[#1f2937]">CIRPASS</span>
                </div>
            );
        case "GS1":
            return (
                <div className="flex items-center gap-1 text-[#002c6c]">
                    <Radio className="w-8 h-8 -rotate-90 stroke-[2.5]" />
                    <span className="font-black text-2xl tracking-tight">GS1</span>
                </div>
            );
        case "Open Apparel Registry":
            return (
                <div className="flex items-center gap-3 text-gray-800">
                    <Hexagon className="w-8 h-8 stroke-[1.5]" />
                    <div className="flex flex-col leading-none">
                        <span className="font-bold uppercase text-xs tracking-widest">Open</span>
                        <span className="font-bold uppercase text-xs tracking-widest">Apparel</span>
                        <span className="font-bold uppercase text-xs tracking-widest">Registry</span>
                    </div>
                </div>
            );
        case "Sustainable Apparel Coalition":
            return (
                <div className="flex items-center gap-2 text-[#4a5af9]">
                    <InfinityIcon className="w-8 h-8 stroke-[2]" />
                    <div className="flex flex-col leading-none text-gray-500">
                        <span className="text-sm font-medium">Sustainable</span>
                        <span className="text-sm font-light">Apparel Coalition</span>
                    </div>
                </div>
            );
        case "Textile Exchange":
            return (
                <div className="flex items-center gap-2 text-black">
                    <Layers className="w-8 h-8 stroke-[1.5]" />
                    <div className="flex flex-col leading-none">
                        <span className="font-bold text-sm">Textile</span>
                        <span className="font-bold text-sm">Exchange</span>
                    </div>
                </div>
            );
        case "Sustainable Markets Initiative":
            return (
                <div className="flex items-center gap-2 text-[#006847]">
                    <Award className="w-8 h-8 stroke-[1.5]" />
                    <div className="flex flex-col leading-none text-xs font-bold uppercase tracking-tight text-gray-600">
                        <span>Sustainable</span>
                        <span>Markets</span>
                        <span>Initiative</span>
                    </div>
                </div>
            );
        default:
            return <span className="text-xl font-bold text-gray-400">{name}</span>;
    }
};

export default function InfinitePartners() {
    return (
        <section className="py-16 border-b border-gray-100 bg-white overflow-hidden">
            <div className="container mx-auto px-6 mb-12 text-center">
                <span className="bg-gray-100/80 text-gray-500 px-6 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em]">
                    Trusted Partners
                </span>
            </div>

            <div className="relative flex overflow-hidden mask-linear-fade">
                {/* Gradient Masks */}
                <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

                {/* Animated Track */}
                <motion.div
                    className="flex items-center space-x-20 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    {/* First Loop */}
                    {partners.map((name, i) => (
                        <div key={i} className="opacity-90 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110 cursor-alias">
                            <LogoRenderer name={name} />
                        </div>
                    ))}

                    {/* Seamless Loop Duplicate */}
                    {partners.map((name, i) => (
                        <div key={`dup-${i}`} className="opacity-90 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110 cursor-alias">
                            <LogoRenderer name={name} />
                        </div>
                    ))}
                    {/* Safety Triplicate */}
                    {partners.map((name, i) => (
                        <div key={`tri-${i}`} className="opacity-90 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110 cursor-alias">
                            <LogoRenderer name={name} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
