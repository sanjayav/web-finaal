"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCcw, ArrowRight, Activity, Database, Layers, CheckCircle, ShieldCheck, Leaf, Factory, Truck } from "lucide-react";

type Category = "Structural" | "Flat Products" | "Long Products";

const categories: Category[] = ["Structural", "Flat Products", "Long Products"];

const productData = {
    "Structural": {
        image: "/images/steel_beam.png",
        visuals: {
            "H-Beam": "/images/steel_h_beam.png",
            "I-Beam": "/images/steel_i_beam.png",
            "Channel": "/images/steel_channel.png",
            "Angle": "/images/steel_angle.png"
        },
        subCategories: ["H-Beam", "I-Beam", "Channel", "Angle"],
        defaultGrade: "S355J2 (High Strength)",
        pcf: "1.42",
        recycled: "98%",
        renewables: "56%"
    },
    "Flat Products": {
        image: "/images/steel_coil.png",
        visuals: {
            "Hot Rolled Coil": "/images/steel_hot_rolled.png",
            "Cold Rolled Coil": "/images/steel_cold_rolled.png",
            "Galvanized": "/images/steel_galvanized.png"
        },
        subCategories: ["Hot Rolled Coil", "Cold Rolled Coil", "Galvanized"],
        defaultGrade: "DC01 (Cold Forming)",
        pcf: "1.85",
        recycled: "34%",
        renewables: "42%"
    },
    "Long Products": {
        image: "/images/steel_long_products.png",
        visuals: {
            "Rebar": "/images/steel_rebar.png",
            "Wire Rod": "/images/steel_wire_rod.png",
            "Rail": "/images/steel_rail.png"
        },
        subCategories: ["Rebar", "Wire Rod", "Rail"],
        defaultGrade: "B500B (Reinforcement)",
        pcf: "0.95",
        recycled: "100%",
        renewables: "85%"
    },
};

export default function InteractiveSteelDPP() {
    const [selectedCategory, setSelectedCategory] = useState<Category>("Structural");
    const [selectedSubCategory, setSelectedSubCategory] = useState("H-Beam");
    const [grade, setGrade] = useState("S355J2 (High Strength)");
    const [isGenerated, setIsGenerated] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleCategoryChange = (cat: Category) => {
        setSelectedCategory(cat);
        setSelectedSubCategory(productData[cat].subCategories[0]);
        setGrade(productData[cat].defaultGrade);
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
        <section className="py-24 bg-[#050b0a] text-white relative overflow-hidden font-sans min-h-[900px]">
            {/* Background Elements - Green Steel Theme (Cyber/Eco) */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[20%] w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[130px]" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-4 border border-emerald-500/20 rounded-full">
                        <Leaf className="w-3 h-3" /> Green Steel Initiative
                    </div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight"
                    >
                        Fe Trail <span className="text-emerald-400">Passport</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 max-w-xl mx-auto font-medium"
                    >
                        Generate an ESPR-ready Digital Product Passport with real-time carbon footprinting and full material traceability.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                    {/* Left: Product Visual */}
                    <div className="relative h-[550px] flex items-center justify-center bg-[#0a110f] rounded-2xl border border-white/5 shadow-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/5 to-cyan-900/5" />

                        {/* Compliance Overlay (like screenshots) */}
                        <div className="absolute top-6 left-6 z-20 flex flex-col gap-3">
                            <div className="bg-[#0f1a16]/80 backdrop-blur-md border border-emerald-500/30 p-4 rounded-xl shadow-lg">
                                <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1">ESPR Status</div>
                                <div className="flex items-center gap-2 text-white font-bold text-lg">
                                    <ShieldCheck className="w-5 h-5 text-emerald-400" /> Compliant
                                </div>
                            </div>
                        </div>

                        {/* Center Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[80px]" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedCategory}
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="relative z-10 w-[85%] h-[85%] flex items-center justify-center"
                            >
                                <Image
                                    // @ts-ignore
                                    src={productData[selectedCategory].visuals?.[selectedSubCategory] || productData[selectedCategory].image}
                                    alt={selectedCategory}
                                    width={600}
                                    height={600}
                                    className="object-contain drop-shadow-2xl"
                                    priority
                                />

                                {/* Floating Data Points (Cyber style) */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="absolute bottom-10 right-10 bg-black/60 backdrop-blur-md border-l-2 border-cyan-400 p-4 text-right"
                                >
                                    <div className="text-xs text-cyan-400 font-mono mb-1">BATCH ID</div>
                                    <div className="text-xl font-bold font-mono">TS-BF11-0925</div>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Right: Controls or Results */}
                    <div className="relative h-full">
                        {!isGenerated ? (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8 p-1"
                            >
                                {/* Category Selector */}
                                <div className="space-y-4">
                                    <label className="block text-xs font-bold text-emerald-400/80 uppercase tracking-widest">
                                        Select Category
                                    </label>
                                    <div className="flex flex-wrap gap-3">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                onClick={() => handleCategoryChange(cat)}
                                                className={`px-5 py-3 text-sm font-bold rounded-lg transition-all duration-300 border ${selectedCategory === cat
                                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                                                    : "bg-[#0f1211] text-gray-500 border-white/5 hover:border-white/10 hover:text-gray-300"
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Form Area */}
                                <div className="space-y-6 bg-[#0a110f] p-8 rounded-2xl border border-white/5">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-4 uppercase tracking-widest">
                                            Product Configuration
                                        </label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {productData[selectedCategory].subCategories.map((sub) => (
                                                <button
                                                    key={sub}
                                                    onClick={() => setSelectedSubCategory(sub)}
                                                    className={`px-4 py-3 text-sm font-semibold rounded-lg text-left transition-all ${selectedSubCategory === sub
                                                        ? "bg-cyan-900/20 text-cyan-400 border border-cyan-500/30"
                                                        : "bg-[#151a18] text-gray-400 border border-transparent hover:bg-[#1c2220]"
                                                        }`}
                                                >
                                                    {sub}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 mb-3 uppercase tracking-widest">
                                            Steel Grade
                                        </label>
                                        <input
                                            type="text"
                                            value={grade}
                                            onChange={(e) => setGrade(e.target.value)}
                                            className="w-full bg-[#151a18] border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors font-mono text-sm"
                                        />
                                    </div>

                                    <div className="h-px w-full bg-white/5 my-6" />

                                    {/* Fake 'Live' Data Stream */}
                                    <div className="flex justify-between items-center text-xs font-mono text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            System Connectivity: <span className="text-emerald-500">Active</span>
                                        </div>
                                        <div>Latency: 12ms</div>
                                    </div>
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={loading}
                                    className="w-full py-5 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-bold text-lg rounded-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-3 group"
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
                                            Fabricate Passport
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#0a110f] border border-emerald-500/20 rounded-2xl p-6 relative overflow-hidden h-full flex flex-col"
                            >
                                <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />

                                {/* Header */}
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">Digital Product Passport</h3>
                                        <div className="text-xs text-emerald-400 font-mono uppercase">ID: {selectedSubCategory.toUpperCase()}-{Math.floor(Math.random() * 1000)}</div>
                                    </div>
                                    <div className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded border border-emerald-500/20">
                                        VERIFIED
                                    </div>
                                </div>

                                {/* Metrics Grid (Inspired by Screenshots) */}
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-[#151a18] p-4 rounded-xl border border-white/5">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Leaf className="w-4 h-4 text-emerald-400" />
                                            <span className="text-xs text-gray-400 uppercase font-bold">Carbon Footprint</span>
                                        </div>
                                        <div className="text-2xl font-bold text-white">{productData[selectedCategory].pcf} <span className="text-sm text-gray-500 font-normal">tCO2e/t</span></div>
                                    </div>
                                    <div className="bg-[#151a18] p-4 rounded-xl border border-white/5">
                                        <div className="flex items-center gap-2 mb-2">
                                            <RefreshCcw className="w-4 h-4 text-cyan-400" />
                                            <span className="text-xs text-gray-400 uppercase font-bold">Recycled Content</span>
                                        </div>
                                        <div className="text-2xl font-bold text-white">{productData[selectedCategory].recycled}</div>
                                    </div>
                                </div>

                                {/* Supply Chain Visualization */}
                                <div className="mb-8">
                                    <div className="text-xs text-gray-500 uppercase font-bold mb-4 flex items-center gap-2">
                                        <Activity className="w-3 h-3" /> Supply Chain Timeline
                                    </div>
                                    <div className="relative pl-4 space-y-6 border-l border-white/10 ml-2">
                                        {[
                                            { label: "Mining", loc: "Carajás, Brazil", date: "2025-10-15", icon: Factory },
                                            { label: "Pelletizing", loc: "Vitoria, Brazil", date: "2025-10-18", icon: Layers },
                                            { label: "Smelting (EAF)", loc: "Duisburg, Germany", date: "2025-10-25", icon: Factory },
                                            { label: "Rolling", loc: "IJKmuiden, NL", date: "2025-10-28", icon: Activity },
                                        ].map((step, i) => (
                                            <div key={i} className="relative">
                                                <div className="absolute -left-[21px] top-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a110f]" />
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
                                    <button className="w-full py-3 bg-[#151a18] border border-white/10 hover:bg-[#1c2220] rounded-lg text-sm font-bold text-white transition-all flex items-center justify-center gap-2 mb-3">
                                        <Database className="w-4 h-4 text-cyan-400" /> View Blockchain Record
                                    </button>
                                    <button
                                        onClick={resetGenerator}
                                        className="text-gray-500 hover:text-white text-xs font-bold w-full text-center transition-colors"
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
