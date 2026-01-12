"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCcw, ArrowRight, ScanLine } from "lucide-react";

type Category = "Rolled Products" | "Extrusions" | "Castings";
type Theme = "Industrial" | "Minimal";

const categories: Category[] = ["Rolled Products", "Extrusions", "Castings"];

const productData = {
    "Rolled Products": {
        image: "/images/aluminium_coil.png",
        visuals: {
            "Coil": "/images/aluminium_coil.png",
            "Sheet": "/images/aluminium_sheet.png",
            "Plate": "/images/aluminium_plate.png",
            "Foil": "/images/aluminium_foil.png"
        },
        subCategories: ["Coil", "Sheet", "Plate", "Foil"],
        defaultAlloy: "Series 5000 (Al-Mg)",
    },
    Extrusions: {
        image: "/images/aluminium_profile.png",
        visuals: {
            "Window Profile": "/images/aluminium_window_profile.png",
            "Structural Beam": "/images/aluminium_beam.png",
            "Heat Sink": "/images/aluminium_heatsink.png"
        },
        subCategories: ["Window Profile", "Structural Beam", "Heat Sink"],
        defaultAlloy: "Series 6000 (Al-Mg-Si)",
    },
    Castings: {
        image: "/images/aluminium_casting.png",
        visuals: {
            "Engine Block": "/images/aluminium_engine_block.png",
            "Wheel Rim": "/images/aluminium_wheel.png",
            "Housing": "/images/aluminium_housing.png"
        },
        subCategories: ["Engine Block", "Wheel Rim", "Housing"],
        defaultAlloy: "Series 3000 (Al-Mn)",
    },
};

export default function InteractiveAluminiumDPP() {
    const [selectedCategory, setSelectedCategory] = useState<Category>("Rolled Products");
    const [selectedSubCategory, setSelectedSubCategory] = useState("Coil");
    const [alloy, setAlloy] = useState("Series 5000 (Al-Mg)");
    const [theme, setTheme] = useState<Theme>("Minimal");
    const [isGenerated, setIsGenerated] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleCategoryChange = (cat: Category) => {
        setSelectedCategory(cat);
        setSelectedSubCategory(productData[cat].subCategories[0]);
        setAlloy(productData[cat].defaultAlloy);
        setIsGenerated(false);
    };

    const handleGenerate = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setIsGenerated(true);
        }, 600);
    };

    const resetGenerator = () => {
        setIsGenerated(false);
    };

    return (
        <section className="py-24 bg-[#1a1a1a] text-white relative overflow-hidden font-sans">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-gray-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl lg:text-5xl font-bold mb-4 font-mono tracking-tighter"
                    >
                        Al Trail <span className="text-gray-500">Passport</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 max-w-xl mx-auto"
                    >
                        Track provenance, recycled content, and carbon footprint across the aluminium value chain.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    {/* Left: Product Visual */}
                    <div className="relative h-[500px] lg:h-[600px] flex items-center justify-center bg-gradient-to-br from-[#2a2a2a] to-[#111] rounded-3xl border border-white/5 shadow-2xl overflow-hidden group">

                        {/* Interactive Hotspot Line */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 w-[250px] h-[1px] bg-blue-400/30 origin-left z-20"
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-none transform rotate-45 shadow-[0_0_10px_#60a5fa]" />
                        </motion.div>

                        {/* Compliance Overlay */}
                        <div className="absolute top-6 left-6 z-20 flex flex-col gap-3">
                            <div className="bg-[#111]/80 backdrop-blur-md border border-blue-500/30 p-4 rounded-none shadow-lg">
                                <div className="text-xs text-blue-400 font-bold uppercase tracking-wider mb-1">ESPR Status</div>
                                <div className="flex items-center gap-2 text-white font-bold text-lg">
                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div> Compliant
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-200/5 rounded-full blur-[80px]" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedCategory}
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="relative z-10 w-[80%] h-[80%] flex items-center justify-center"
                            >
                                <Image
                                    // @ts-ignore
                                    src={productData[selectedCategory].visuals?.[selectedSubCategory] || productData[selectedCategory].image}
                                    alt={selectedSubCategory}
                                    width={600}
                                    height={600}
                                    className="object-contain drop-shadow-2xl"
                                    priority
                                />

                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="absolute bottom-10 right-10 bg-black/60 backdrop-blur-md border-l-2 border-blue-400 p-4 text-right"
                                >
                                    <div className="text-xs text-blue-400 font-mono mb-1 uppercase">Batch ID</div>
                                    <div className="text-xl font-bold font-mono text-white">AL-88X-2025</div>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Right: Controls */}
                    <div className="relative">
                        {!isGenerated ? (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-10"
                            >
                                {/* Category Selector */}
                                <div className="space-y-4">
                                    <div className="flex flex-wrap gap-2">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                onClick={() => handleCategoryChange(cat)}
                                                className={`px-5 py-2 rounded-none text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${selectedCategory === cat
                                                    ? "bg-white text-black border-white"
                                                    : "bg-transparent text-gray-500 border-gray-800 hover:border-gray-600"
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
                                            Product Type
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {productData[selectedCategory].subCategories.map((sub) => (
                                                <button
                                                    key={sub}
                                                    onClick={() => setSelectedSubCategory(sub)}
                                                    className={`px-4 py-3 rounded-none text-sm border transition-all ${selectedSubCategory === sub
                                                        ? "border-blue-500 bg-blue-500/10 text-blue-400"
                                                        : "border-gray-800 bg-[#111] text-gray-500 hover:border-gray-600"
                                                        }`}
                                                >
                                                    {sub}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
                                            Alloy Series
                                        </label>
                                        <input
                                            type="text"
                                            value={alloy}
                                            onChange={(e) => setAlloy(e.target.value)}
                                            className="w-full bg-[#111] border border-gray-800 rounded-none px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm"
                                        />
                                    </div>
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={loading}
                                    className="w-full py-5 bg-white text-black font-bold text-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group uppercase tracking-tight"
                                >
                                    {loading ? (
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        >
                                            <RefreshCcw className="w-5 h-5" />
                                        </motion.div>
                                    ) : (
                                        <>
                                            Create Passport
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#111] border border-blue-500/20 rounded-xl p-6 relative overflow-hidden h-full flex flex-col"
                            >
                                <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-blue-500 to-gray-500" />

                                {/* Header */}
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1 font-mono tracking-tight">Digital Product Passport</h3>
                                        <div className="text-xs text-blue-400 font-mono uppercase">ID: {selectedSubCategory.toUpperCase().substring(0, 3)}-AL{Math.floor(Math.random() * 900) + 100}</div>
                                    </div>
                                    <div className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded border border-blue-500/20 uppercase tracking-widest">
                                        VERIFIED
                                    </div>
                                </div>

                                {/* Metrics Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-[#1a1a1a] p-4 rounded-lg border border-white/5">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                                            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Carbon Footprint</span>
                                        </div>
                                        <div className="text-2xl font-bold text-white font-mono">4.2 <span className="text-sm text-gray-500 font-normal">kgCO2e</span></div>
                                    </div>
                                    <div className="bg-[#1a1a1a] p-4 rounded-lg border border-white/5">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500" />
                                            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Recycled Content</span>
                                        </div>
                                        <div className="text-2xl font-bold text-white font-mono">75%</div>
                                    </div>
                                </div>

                                {/* Supply Chain Visualization */}
                                <div className="mb-8">
                                    <div className="text-xs text-gray-500 uppercase font-bold mb-4 flex items-center gap-2 tracking-widest">
                                        <ScanLine className="w-3 h-3 text-blue-400" /> Supply Chain Timeline
                                    </div>
                                    <div className="relative pl-4 space-y-6 border-l border-white/10 ml-2">
                                        {[
                                            { label: "Bauxite Mining", loc: "Weipa, Australia", date: "2025-08-10" },
                                            { label: "Alumina Refining", loc: "Gladstone, Australia", date: "2025-08-25" },
                                            { label: "Smelting (Hydro)", loc: "Sunndal, Norway", date: "2025-09-15" },
                                            { label: "Fabrication", loc: "Grevenbroich, DE", date: "2025-09-30" },
                                        ].map((step, i) => (
                                            <div key={i} className="relative">
                                                <div className="absolute -left-[21px] top-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-[#111]" />
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <div className="text-sm font-bold text-white">{step.label}</div>
                                                        <div className="text-xs text-gray-500">{step.loc}</div>
                                                    </div>
                                                    <div className="text-xs font-mono text-blue-400/80">{step.date}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <button className="w-full py-3 bg-[#1a1a1a] border border-white/10 hover:bg-[#222] rounded-none text-sm font-bold text-white transition-all flex items-center justify-center gap-2 mb-3 uppercase tracking-wide">
                                        <ScanLine className="w-4 h-4 text-blue-400" /> View Blockchain Record
                                    </button>
                                    <button
                                        onClick={resetGenerator}
                                        className="text-gray-500 hover:text-white text-xs font-bold w-full text-center transition-colors uppercase tracking-widest"
                                    >
                                        Create New Passport
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
