"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Globe, Recycle, Zap, Layers, BarChart3, Fingerprint, Lock, ArrowRight } from "lucide-react";

const features = [
    {
        title: "CBAM & ESPR Ready",
        description: "Automated compliance reporting for the EU Carbon Border Adjustment Mechanism and Ecodesign for Sustainable Products Regulation.",
        icon: ShieldCheck
    },
    {
        title: "Material Circularity",
        description: "Track recycled content percentages (pre-consumer vs. post-consumer) to validate low-carbon aluminium claims.",
        icon: Recycle
    },
    {
        title: "Alloy Fingerprinting",
        description: "Immutable digital record of chemical composition and mechanical properties linked to specific heat/lot numbers.",
        icon: Fingerprint
    },
    {
        title: "Supply Chain Mapping",
        description: "End-to-end traceability from bauxite mining and alumina refining to smelting and final processing.",
        icon: Globe
    }
];

const useCases = [
    {
        title: "Automotive",
        description: "Validate low-carbon aluminium for EV chassis and body panels.",
        stats: "Reduce Scope 3 via lightweighting"
    },
    {
        title: "Construction",
        description: "Facades and window profiles with documented EPDs.",
        stats: "LEED/BREEAM certification data"
    },
    {
        title: "Packaging",
        description: "Verify recycling loops for beverage cans and foils.",
        stats: "Closed-loop verification"
    }
];

export default function AluminiumFeatures() {
    return (
        <section className="py-24 bg-[#1a1a1a] text-white relative overflow-hidden">
            {/* Background Noise */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>

            {/* Features Grid */}
            <div className="container mx-auto px-6 lg:px-12 mb-32 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-blue-400 font-mono text-xs tracking-[0.2em] uppercase mb-4 block">Platform Capabilities</span>
                    <h2 className="text-3xl lg:text-5xl font-bold mb-6 font-mono tracking-tighter">
                        ENGINEERED FOR <span className="text-gray-500">TRANSPARENCY</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Al Trail™ provides the digital infrastructure to map, measure, and monetize sustainable aluminium production.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-[#222] p-8 border border-white/5 hover:border-blue-500/30 transition-all duration-300 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <feature.icon className="w-24 h-24 text-blue-500 transform rotate-12" />
                            </div>

                            <div className="w-12 h-12 bg-gray-900 rounded-none flex items-center justify-center mb-6 group-hover:bg-blue-900/20 transition-colors border border-white/5">
                                <feature.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                            </div>
                            <h3 className="text-lg font-bold mb-3 text-gray-200 font-mono uppercase">{feature.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed relative z-10">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Wireframe / Platform Preview Section */}
            <div className="container mx-auto px-6 lg:px-12 mb-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Visual - The Wireframe */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Browser Window Frame */}
                        <div className="bg-[#111] rounded-xl border border-gray-800 shadow-2xl overflow-hidden relative">
                            {/* Window Header */}
                            <div className="bg-[#1a1a1a] px-4 py-3 border-b border-gray-800 flex items-center gap-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                                </div>
                                <div className="flex-1 bg-black/50 h-6 rounded-md flex items-center px-3">
                                    <span className="text-[10px] text-gray-600 font-mono">app.altrail.io/dashboard/passport/AL-5X99</span>
                                </div>
                            </div>

                            {/* Dashboard Content */}
                            <div className="p-6 bg-[#0a0a0a] min-h-[400px]">
                                {/* Header */}
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <div className="text-2xl font-bold text-white mb-1">Aluminum 6063 T6</div>
                                        <div className="text-xs text-blue-400 font-mono">PASS-2025-EU-8821X</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="px-2 py-1 bg-emerald-900/20 text-emerald-400 text-[10px] font-bold border border-emerald-900/50 rounded flex items-center gap-1">
                                            <ShieldCheck className="w-3 h-3" /> CBAM READY
                                        </div>
                                    </div>
                                </div>

                                {/* Main Stats */}
                                <div className="grid grid-cols-4 gap-4 mb-8">
                                    {[
                                        { label: "Carbon Footprint", value: "4.2", unit: "kgCO2e/kg", color: "text-white" },
                                        { label: "Recycled Content", value: "78%", unit: "Post-Consumer", color: "text-blue-400" },
                                        { label: "Origin", value: "Norway", unit: "Hydro Power", color: "text-white" },
                                        { label: "Compliance", value: "A+", unit: "ESPR Score", color: "text-emerald-400" },
                                    ].map((stat, i) => (
                                        <div key={i} className="bg-[#151515] p-3 rounded border border-white/5">
                                            <div className="text-[10px] text-gray-500 mb-1">{stat.label}</div>
                                            <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                                            <div className="text-[9px] text-gray-600">{stat.unit}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Layout Split */}
                                <div className="grid grid-cols-3 gap-6 h-48">
                                    {/* Map/Supply Chain */}
                                    <div className="col-span-1 bg-[#151515] rounded border border-white/5 p-3 relative overflow-hidden">
                                        <div className="text-[10px] text-gray-500 mb-2 uppercase tracking-wider">Supply Chain Origin</div>
                                        {/* Abstract Map Dots */}
                                        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6] animate-pulse"></div>
                                        <div className="absolute top-1/3 left-1/3 w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                                        <div className="absolute bottom-1/4 right-1/4 w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                                        {/* Connector Lines */}
                                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                                            <path d="M50 40 L100 80" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
                                        </svg>
                                    </div>

                                    {/* Sankey / Lifecycle Chart */}
                                    <div className="col-span-2 bg-[#151515] rounded border border-white/5 p-3 flex flex-col">
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Lifecycle Emissions Breakdown</div>
                                            <div className="flex gap-2">
                                                <div className="w-2 h-2 rounded bg-blue-500/50"></div>
                                                <div className="w-2 h-2 rounded bg-gray-700"></div>
                                                <div className="w-2 h-2 rounded bg-emerald-500/50"></div>
                                            </div>
                                        </div>
                                        <div className="flex-1 flex items-end gap-1 relative">
                                            {/* Abstract Chart Bars */}
                                            <div className="w-full bg-[#111] h-32 rounded flex items-end overflow-hidden relative">
                                                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                                                    <path d="M0,128 C50,128 50,40 100,40 L100,128 L0,128 Z" fill="url(#gradient)" opacity="0.5" />
                                                    <defs>
                                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                                                            <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
                                                        </linearGradient>
                                                    </defs>
                                                </svg>
                                                <div className="w-[20%] h-[40%] bg-blue-900/30 mx-1 border-t border-blue-500/50"></div>
                                                <div className="w-[30%] h-[60%] bg-blue-900/40 mx-1 border-t border-blue-500/60"></div>
                                                <div className="w-[25%] h-[20%] bg-emerald-900/30 mx-1 border-t border-emerald-500/50"></div>
                                                <div className="w-[25%] h-[10%] bg-gray-800 mx-1 border-t border-gray-600"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decor elements */}
                        <div className="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-blue-600/20 rounded-full blur-[100px]"></div>
                        <div className="absolute -z-10 -top-10 -left-10 w-40 h-40 bg-emerald-600/20 rounded-full blur-[100px]"></div>
                    </motion.div>

                    {/* Text / Why Us */}
                    <div className="pl-0 lg:pl-10">
                        <div className="inline-block px-3 py-1 bg-white/5 text-white text-xs font-bold tracking-widest uppercase mb-6 border border-white/10">
                            The Al Trail™ Platform
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                            From Bauxite to Building:<br />
                            <span className="text-blue-500">Unbroken Traceability</span>
                        </h2>
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="mt-1">
                                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/50">
                                        <Zap className="w-3 h-3 text-blue-400" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2">Primary vs. Secondary Data</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">Differentiate between generic industry averages and actual primary data from your specific potlines and recycling centers.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-1">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50">
                                        <Layers className="w-3 h-3 text-emerald-400" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2">Composition Intelligence</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">Manage complex alloy specifications with tolerance verification and automated mill test certificate generation.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-1">
                                    <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center border border-yellow-500/50">
                                        <Lock className="w-3 h-3 text-yellow-400" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2">Selective Disclosure</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">Share carbon data with customers while keeping proprietary alloy recipes and upstream supplier identities hidden.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-10 border-t border-white/5">
                            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6">Trusted by Industry Leaders in</h4>
                            <div className="grid grid-cols-3 gap-4">
                                {useCases.map((useCase, i) => (
                                    <div key={i} className="group cursor-default">
                                        <div className="text-white font-bold mb-1 group-hover:text-blue-400 transition-colors">{useCase.title}</div>
                                        <div className="text-[10px] text-gray-500">{useCase.stats}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="container mx-auto px-6 lg:px-12 text-center">
                <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold text-lg uppercase tracking-wide hover:bg-gray-200 transition-colors rounded-none">
                    Start Your Trial <ArrowRight className="w-4 h-4" />
                </button>
                <p className="mt-4 text-xs text-gray-500 font-mono">No credit card required for demo access.</p>
            </div>
        </section>
    );
}
