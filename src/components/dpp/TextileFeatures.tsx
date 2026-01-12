"use client";

import { motion } from "framer-motion";
import { ScanLine, Smartphone, Share2, Globe, ShieldCheck, Database, Zap, Layers, AlertCircle, Bell, ArrowRight } from "lucide-react";

const valueProps = [
    {
        title: "Traceable",
        description: "Product data is linked to physical product for end-to-end traceability.",
        icon: ScanLine
    },
    {
        title: "Intelligent",
        description: "Products can be scanned by consumers to access rich information and services.",
        icon: Smartphone
    },
    {
        title: "Valuable",
        description: "Products data can be shared with value chain partners to scale circular services.",
        icon: Share2
    }
];

const requirements = [
    {
        text: "A data carrier, connected to a unique product identifier, shall be physically present on or with a product.",
    },
    {
        text: "All information included in the DPP shall be based on open standards, developed with an interoperable format and shall be machine-readable, structured and searchable.",
    },
    {
        text: "The information included in the DPP shall refer to the product model, batch or item.",
    }
];

const features = [
    {
        title: "UPSTREAM DATA CAPTURE",
        subtitle: "Evidence-First Supply Chain Truth Engine",
        description: "Structured supplier inputs across raw material (Tier 4), processing (Tier 3), fabric mills (Tier 2), and garment manufacturing (Tier 1). Automate data collection with bulk CSV uploads and verification flows.",
        icon: Database,
        points: ["Tier 1-4 Coverage", "Material Carbon Intensity", "Chemical Risk Index"]
    },
    {
        title: "PRODUCT & TEMPLATE MASTER",
        subtitle: "Portfolio ESPR Readiness Engine",
        description: "Define compliant product templates and track passport readiness in real-time. Monitor completion across critical modules: Materials, Durability, Chemicals, LCA, Social, and End-of-Life.",
        icon: ShieldCheck,
        points: ["Ready-for-Market Scores", "Compliance Timelines", "Module-Level Tracking"]
    },
    {
        title: "MULTI-SUPPLIER MANAGEMENT",
        subtitle: "Upstream Supplier Verification System",
        description: "Manage and monitor suppliers across all tiers. Centralized dashboard to track 'Verified', 'Pending', and 'Flagged' statuses, ensuring only compliant data enters your product passports.",
        icon: Globe,
        points: ["Supplier Reliability Metrics", "Evidence Documentation", "NCR Risk Management"]
    }
];

export default function TextileFeatures() {
    return (
        <section className="py-24 bg-[#05110e] text-white relative overflow-hidden font-sans">
            {/* Background Noise */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>

            {/* Intro Section */}
            <div className="container mx-auto px-6 lg:px-12 mb-32 relative z-10 text-center">
                <span className="text-[var(--primary-green)] font-mono text-xs tracking-[0.2em] uppercase mb-4 block">Trusted Partners</span>
                <h2 className="text-3xl lg:text-5xl font-bold mb-6 font-mono tracking-tighter max-w-4xl mx-auto">
                    Bring <span className="text-emerald-500">Confidence</span> to Your Enterprise
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed text-lg mb-12">
                    Partner with the technology leader at the forefront of sustainability, compliance, and ESG. Powering Digital Product Passports for global retail brands.
                </p>

                {/* Trusted Partners Grid */}
                <div>
                    <span className="text-emerald-500/50 font-mono text-[10px] tracking-widest uppercase mb-6 block">Trusted by Industry Leaders</span>
                    <div className="flex flex-wrap justify-center gap-6 lg:gap-10 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                        {["UNECE", "Policy Hub", "Open Apparel Registry", "Textile Exchange", "Marklytics", "TÜV Rheinland", "CIRPASS", "GS1", "Smart ESG"].map((partner) => (
                            <div key={partner} className="h-12 px-6 flex items-center justify-center border border-white/5 rounded bg-white/[0.02] hover:bg-white/5 hover:border-emerald-500/20 transition-all cursor-default">
                                <span className="font-semibold text-sm lg:text-base tracking-tight text-gray-300">{partner}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* What is DPP Section */}
            <div className="container mx-auto px-6 lg:px-12 mb-32 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {valueProps.map((prop, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-[#0f1a16] p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all duration-300 group"
                        >
                            <div className="w-12 h-12 bg-emerald-900/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
                                <prop.icon className="w-6 h-6 text-emerald-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{prop.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {prop.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Legislation Section */}
            <div className="container mx-auto px-6 lg:px-12 mb-32 relative z-10">
                <div className="bg-[#0a1512] rounded-3xl p-8 lg:p-12 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Layers className="w-6 h-6 text-emerald-500" />
                                EU Strategy for Sustainable Textiles
                            </h3>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                Released in March 2022, this strategy calls for DPPs to be mandatory on textiles sold in Europe by 2030. It relies on the Ecodesign for Sustainable Products Regulation (ESPR) to define requirements.
                            </p>
                            <div className="p-4 bg-emerald-900/10 border border-emerald-500/20 rounded-xl text-sm text-emerald-300">
                                <span className="font-bold block mb-1">Key Timeline:</span>
                                The ESPR is expected to be adopted in 2024, when specific DPP requirements will start to be written as Delegated Acts.
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <AlertCircle className="w-6 h-6 text-emerald-500" />
                                Key Legislation Requirements
                            </h3>
                            <ul className="space-y-4">
                                {requirements.map((req, i) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2.5 shrink-0" />
                                        <p className="text-gray-400 text-sm leading-relaxed">{req.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Platform Solution Section */}
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                        The <span className="text-emerald-500">Poly Trail</span> Solution
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Create traceable, transparent and compliant products with a scalable Digital Product Passport solution.
                    </p>
                </div>

                <div className="space-y-8">
                    {features.map((feat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-[#0f1a16] rounded-2xl border border-white/5 p-8 lg:p-10 hover:border-emerald-500/30 transition-all flex flex-col md:flex-row gap-8 items-center"
                        >
                            <div className="w-full md:w-1/3 shrink-0">
                                <div className="bg-emerald-900/10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
                                    <feat.icon className="w-10 h-10 text-emerald-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{feat.title}</h3>
                                <p className="text-emerald-500 font-medium mb-4">{feat.subtitle}</p>
                            </div>

                            <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                                <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                                    {feat.description}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {feat.points.map((point, k) => (
                                        <div key={k} className="flex items-center gap-2 text-sm text-gray-300">
                                            <div className="w-4 h-4 rounded-full border border-emerald-500/50 flex items-center justify-center">
                                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                            </div>
                                            {point}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
