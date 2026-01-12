"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, QrCode, RefreshCcw, ArrowRight } from "lucide-react";

type Category = "Apparels" | "Bag" | "Home Textiles";

const categories: Category[] = ["Apparels", "Bag", "Home Textiles"];

const productData: Record<Category, any> = {
    Apparels: {
        image: "/images/tshirt_mockup_v2.png",
        subCategories: ["T-Shirt", "Sweater", "Hoodie", "Jeans"],
        subCategoryImages: {
            "T-Shirt": "/images/tshirt_mockup_v2.png",
            "Sweater": "/images/sweater_mockup.png",
            "Hoodie": "/images/hoodie_mockup_premium.png",
            "Jeans": "/images/jeans_mockup.png"
        },
        defaultBlend: "Organic Cotton",
        circularScore: "A+",
        recyclability: "98%",
        timeline: [
            { label: "Fiber Sourcing", loc: "Izmir, Turkey", date: "2025-02-10" },
            { label: "Spinning & Weaving", loc: "Bursa, Turkey", date: "2025-02-25" },
            { label: "Dyeing & Finishing", loc: "Milan, Italy", date: "2025-03-15" },
            { label: "Garment Assembly", loc: "Braga, Portugal", date: "2025-03-30" },
        ]
    },
    Bag: {
        image: "/images/totebag_mockup_v2.png",
        subCategories: ["Tote Bag", "Backpack", "Clutch"],
        subCategoryImages: {
            "Tote Bag": "/images/tote_bag_dark_emerald.png",
            "Backpack": "/images/backpack_dark_emerald.png",
            "Clutch": "/images/clutch_dark_emerald.png"
        },
        defaultBlend: "Canvas",
        circularScore: "A",
        recyclability: "100%",
        timeline: [
            { label: "Cotton Farming", loc: "Gujarat, India", date: "2025-01-15" },
            { label: "Ginning & Spinning", loc: "Ahmedabad, India", date: "2025-02-01" },
            { label: "Canvas Weaving", loc: "Ho Chi Minh, VN", date: "2025-02-20" },
            { label: "Bag Stitching", loc: "Hanoi, Vietnam", date: "2025-03-10" },
        ]
    },
    "Home Textiles": {
        image: "/images/pillow_mockup_v2.png",
        subCategories: ["Pillow", "Bed Sheet", "Curtains"],
        subCategoryImages: {
            "Pillow": "/images/pillow_mockup_premium.png",
            "Bed Sheet": "/images/bed_sheet_mockup.png",
            "Curtains": "/images/curtains_mockup.png"
        },
        defaultBlend: "Bamboo",
        circularScore: "B+",
        recyclability: "85%",
        timeline: [
            { label: "Bamboo Harvesting", loc: "Sichuan, China", date: "2025-01-20" },
            { label: "Pulp Processing", loc: "Chengdu, China", date: "2025-02-05" },
            { label: "Fiber Spinning", loc: "Shanghai, China", date: "2025-02-25" },
            { label: "Textile Finishing", loc: "Istanbul, Turkey", date: "2025-03-20" },
        ]
    },
};

export default function InteractiveDPP() {
    const [selectedCategory, setSelectedCategory] = useState<Category>("Apparels");
    const [selectedSubCategory, setSelectedSubCategory] = useState("T-Shirt");
    const [blend, setBlend] = useState("Organic Cotton");
    const [isGenerated, setIsGenerated] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleCategoryChange = (cat: Category) => {
        setSelectedCategory(cat);
        setSelectedSubCategory(productData[cat].subCategories[0]);
        setBlend(productData[cat].defaultBlend);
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
        <section className="py-24 bg-[#05110e] text-white relative overflow-hidden font-sans">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-[var(--primary-green)]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-emerald-900/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl lg:text-5xl font-bold mb-4"
                    >
                        Poly Trail <span className="text-gray-500">Passport</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 max-w-xl mx-auto"
                    >
                        Experience the future of transparency. Create a live passort example right here.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    {/* Left: Product Visual */}
                    <div className="relative h-[500px] lg:h-[600px] flex items-center justify-center bg-gradient-to-br from-[#0a1f18] to-[#050f0c] rounded-3xl border border-white/5 shadow-2xl overflow-hidden group">

                        {/* Interactive Hotspot Line */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 w-[300px] h-[1px] bg-white/20 origin-left z-20"
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
                        </motion.div>

                        {/* Center Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[var(--primary-green)]/10 rounded-full blur-[80px]" />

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
                                    src={productData[selectedCategory].subCategoryImages?.[selectedSubCategory] || productData[selectedCategory].image}
                                    alt={selectedCategory}
                                    width={600}
                                    height={600}
                                    className="object-contain drop-shadow-2xl filter brightness-110 contrast-105"
                                    priority
                                />

                                {/* Floating Tags */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 }}
                                    className="absolute bottom-12 left-8 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl flex items-center gap-3"
                                >
                                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs">
                                        <QrCode className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-white text-sm font-bold">{selectedSubCategory}</div>
                                        <div className="text-gray-400 text-xs">{blend}</div>
                                    </div>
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
                                    <div className="flex flex-wrap gap-3">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                onClick={() => handleCategoryChange(cat)}
                                                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === cat
                                                    ? "bg-[var(--primary-green)] text-white shadow-[0_0_20px_rgba(98,173,54,0.3)]"
                                                    : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/5"
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Form Fields */}
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-2">
                                            What is the sub category of your product? *
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {productData[selectedCategory].subCategories.map((sub: string) => (
                                                <button
                                                    key={sub}
                                                    onClick={() => setSelectedSubCategory(sub)}
                                                    className={`px-4 py-2 rounded-lg text-sm border transition-all ${selectedSubCategory === sub
                                                        ? "border-[var(--primary-green)] bg-[var(--primary-green)]/10 text-white"
                                                        : "border-gray-800 bg-gray-900/50 text-gray-500 hover:border-gray-700"
                                                        }`}
                                                >
                                                    {sub}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-2">
                                            What blend is used to make your product?
                                        </label>
                                        <input
                                            type="text"
                                            value={blend}
                                            onChange={(e) => setBlend(e.target.value)}
                                            className="w-full bg-[#0f241d] border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-green)] transition-colors"
                                        />
                                    </div>


                                </div>

                                {/* Generate Button */}
                                <button
                                    onClick={handleGenerate}
                                    disabled={loading}
                                    className="w-full py-5 bg-gradient-to-r from-[var(--primary-green)] to-[#4ade80] rounded-xl font-bold text-lg text-black shadow-lg shadow-green-900/20 hover:shadow-green-900/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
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
                            /* Success State */
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#111] border border-emerald-500/20 rounded-xl p-6 relative overflow-hidden h-full flex flex-col"
                            >
                                <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-[var(--primary-green)] to-emerald-900" />

                                {/* Header */}
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1 font-mono tracking-tight">Poly Trail™ Passport</h3>
                                        <div className="text-xs text-[var(--primary-green)] font-mono uppercase">ID: {selectedSubCategory.toUpperCase().substring(0, 3)}-TEX{Math.floor(Math.random() * 900) + 100}</div>
                                    </div>
                                    <div className="px-3 py-1 bg-[var(--primary-green)]/10 text-[var(--primary-green)] text-xs font-bold rounded border border-[var(--primary-green)]/20 uppercase tracking-widest">
                                        VERIFIED
                                    </div>
                                </div>

                                {/* Metrics Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-[#1a1a1a] p-4 rounded-lg border border-white/5">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Circular</span>
                                        </div>
                                        <div className="text-2xl font-bold text-white font-mono">{productData[selectedCategory].circularScore} <span className="text-sm text-gray-500 font-normal">Score</span></div>
                                    </div>
                                    <div className="bg-[#1a1a1a] p-4 rounded-lg border border-white/5">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                                            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Recyclability</span>
                                        </div>
                                        <div className="text-2xl font-bold text-white font-mono">{productData[selectedCategory].recyclability}</div>
                                    </div>
                                </div>

                                {/* Supply Chain Visualization */}
                                <div className="mb-8">
                                    <div className="text-xs text-gray-500 uppercase font-bold mb-4 flex items-center gap-2 tracking-widest">
                                        <RefreshCcw className="w-3 h-3 text-[var(--primary-green)]" /> Supply Chain Timeline
                                    </div>
                                    <div className="relative pl-4 space-y-6 border-l border-white/10 ml-2">
                                        {productData[selectedCategory].timeline.map((step: any, i: number) => (
                                            <div key={i} className="relative">
                                                <div className="absolute -left-[21px] top-1 w-3 h-3 bg-[var(--primary-green)] rounded-full border-2 border-[#111]" />
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <div className="text-sm font-bold text-white">{step.label}</div>
                                                        <div className="text-xs text-gray-500">{step.loc}</div>
                                                    </div>
                                                    <div className="text-xs font-mono text-emerald-400/80">{step.date}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <button className="w-full py-3 bg-[#1a1a1a] border border-white/10 hover:bg-[#222] rounded-none text-sm font-bold text-white transition-all flex items-center justify-center gap-2 mb-3 uppercase tracking-wide">
                                        <QrCode className="w-4 h-4 text-[var(--primary-green)]" /> View Blockchain Record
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
