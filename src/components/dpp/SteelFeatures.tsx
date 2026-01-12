"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Globe, Lock, Smartphone, BarChart3, Layers, Link as LinkIcon } from "lucide-react";

const features = [
    {
        title: "ESPR & CBAM Compliant",
        description: "Automatically generate passports that meet all EU Ecodesign and Carbon Border Adjustment Mechanism requirements.",
        icon: ShieldCheck
    },
    {
        title: "Real-Time Traceability",
        description: "Track raw materials from mine to manufacture with granular, batch-level precision using our robust blockchain ledger.",
        icon: Globe
    },
    {
        title: "Enterprise Interoperability",
        description: "Seamlessly integrate with SAP, Oracle, and Microsoft Dynamics to pull data without disrupting workflows.",
        icon: LinkIcon
    },
    {
        title: "Data Sovereignty",
        description: "Control exactly who sees what data. Share sensitive specs only with verified partners while keeping public data open.",
        icon: Lock
    }
];

export default function SteelFeatures() {
    return (
        <section className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden">

            {/* Advantages Section */}
            <div className="container mx-auto px-6 lg:px-12 mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-extrabold mb-6">Why Industry Leaders Choose Aeiforo</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Built specifically for the complexities of the steel supply chain. We don't just standardise data; we turn it into a competitive advantage.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-[#111] p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-900/20 transition-colors">
                                <feature.icon className="w-6 h-6 text-gray-400 group-hover:text-emerald-400 transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-200">{feature.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Wireframe / Blueprint Section */}
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-block px-3 py-1 bg-cyan-900/20 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4 border border-cyan-500/20">
                            Platform Architecture
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-extrabold mb-6">Built for the Factory Floor and the Boardroom</h2>
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                                    <Layers className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2">Granular Asset Twin</h4>
                                    <p className="text-gray-400 text-sm">Every coil, beam, and billet gets a unique digital twin, inheriting data from parent materials automatically.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                                    <Smartphone className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2">Mobile Inspection</h4>
                                    <p className="text-gray-400 text-sm">Operators can scan materials on the floor to verify origin, grade, and safety certificates instantly.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                                    <BarChart3 className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2">Automated Carbon Accounting</h4>
                                    <p className="text-gray-400 text-sm">Live PCF calculations based on energy mix and transport data. No more spreadsheets.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Technical Wireframe Visual */}
                    <div className="relative h-[500px] border border-white/10 rounded-xl bg-[#080808] p-4 overflow-hidden shadow-2xl">
                        {/* Background Grid */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

                        {/* Wireframe UI Construction */}
                        <div className="relative z-10 w-full h-full flex flex-col gap-4 p-4 border border-dashed border-gray-800 rounded-lg">
                            {/* Window Header */}
                            <div className="flex items-center gap-2 border-b border-gray-800 pb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                <div className="ml-4 h-2 w-32 bg-gray-800 rounded-full" />
                            </div>

                            {/* Main Content Layout */}
                            <div className="flex gap-4 h-full">
                                {/* Sidebar */}
                                <div className="w-16 flex flex-col gap-3 border-r border-gray-800 pr-4">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className="w-8 h-8 rounded bg-gray-900" />
                                    ))}
                                </div>

                                {/* Dashboard View */}
                                <div className="flex-1 flex flex-col gap-4">
                                    <div className="flex justify-between">
                                        <div className="w-32 h-8 bg-gray-800 rounded" />
                                        <div className="w-24 h-8 bg-cyan-900/20 rounded border border-cyan-500/20" />
                                    </div>

                                    {/* Charts/Cards Wireframe */}
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="h-24 bg-gray-900 rounded border border-gray-800" />
                                        <div className="h-24 bg-gray-900 rounded border border-gray-800" />
                                        <div className="h-24 bg-gray-900 rounded border border-gray-800" />
                                    </div>

                                    <div className="grid grid-cols-3 gap-4 flex-1">
                                        <div className="col-span-2 bg-gray-900 rounded border border-gray-800 relative overflow-hidden">
                                            {/* Fake Graph Lines */}
                                            <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 100 100" preserveAspectRatio="none">
                                                <path d="M0,80 Q25,70 50,40 T100,20" fill="none" stroke="#22d3ee" strokeWidth="0.5" strokeOpacity="0.5" />
                                                <path d="M0,90 Q25,85 50,60 T100,50" fill="none" stroke="#34d399" strokeWidth="0.5" strokeOpacity="0.5" />
                                            </svg>
                                        </div>
                                        <div className="col-span-1 bg-gray-900 rounded border border-gray-800 p-3 space-y-2">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className="h-2 w-full bg-gray-800 rounded" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Annotations */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="absolute top-[20%] right-[10%] cursor-help"
                            >
                                <div className="w-6 h-6 rounded-full bg-emerald-500 animate-ping absolute inset-0" />
                                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-black text-xs font-bold relative z-10">1</div>
                                <div className="absolute left-8 top-0 w-32 bg-black border border-emerald-500 p-2 text-[10px] text-emerald-400 rounded">
                                    Real-time Energy Mix
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="absolute bottom-[30%] left-[30%] cursor-help"
                            >
                                <div className="w-6 h-6 rounded-full bg-cyan-500 animate-ping absolute inset-0" />
                                <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-black text-xs font-bold relative z-10">2</div>
                                <div className="absolute left-8 top-0 w-32 bg-black border border-cyan-500 p-2 text-[10px] text-cyan-400 rounded">
                                    Material Provenance
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
