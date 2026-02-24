"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Database, FileCheck, Share2, Shield, Lock } from "lucide-react";
import BookDemoModal from "@/components/BookDemoModal";

export default function HeroSection() {
    const [demoOpen, setDemoOpen] = useState(false);

    return (
        <section className="relative min-h-screen bg-transparent text-slate-200 flex items-center overflow-hidden pt-20">
            {/* Organic/Noise Background Texture */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-overlay"></div>

            {/* Soft, Earthy Blobs for "Nature" feel - Dark Mode Adapted */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-900/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-900/40 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 w-[900px] h-[900px] bg-emerald-950/50 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-50" />

            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="block text-emerald-400 font-mono text-sm tracking-widest uppercase mb-4 font-bold">
                        Enterprise Grade • Planet First
                    </span>
                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight text-white">
                        Compliance, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
                            Rooted in Truth
                        </span>
                    </h1>
                    <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
                        A modular compliance engine that captures data, validates disclosures, seals evidence on-chain, and delivers audit-ready sustainability reporting.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold transition-all flex items-center gap-2 shadow-xl shadow-emerald-900/20">
                            Explore Platform Flow <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setDemoOpen(true)}
                            className="px-8 py-4 bg-white/5 border border-emerald-500/30 hover:bg-white/10 text-emerald-100 rounded-lg font-semibold transition-all shadow-sm backdrop-blur-sm"
                        >
                            View Live Demo
                        </button>
                    </div>
                </motion.div>

                <BookDemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />

                {/* Animated Abstract System Diagram */}
                <div className="relative h-[600px] w-full flex items-center justify-center">
                    <motion.div
                        className="relative w-full h-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                    >
                        {/* Central Flow Line */}
                        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

                        {/* Nodes */}
                        {[
                            { label: "Data Entry", icon: Database, x: "10%" },
                            { label: "Validation", icon: FileCheck, x: "30%" },
                            { label: "Evidence", icon: Share2, x: "50%" },
                            { label: "Merkle Root", icon: Lock, x: "70%" },
                            { label: "Blockchain", icon: Shield, x: "90%", glow: true }
                        ].map((node, i) => (
                            <motion.div
                                key={i}
                                className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center gap-4"
                                style={{ left: node.x }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 + (i * 0.2), duration: 0.8 }}
                            >
                                <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center z-10 transition-all duration-300 ${node.glow
                                    ? 'shadow-[0_20px_40px_-15px_rgba(16,185,129,0.4)] border-emerald-500 bg-emerald-950 text-emerald-400'
                                    : 'border-emerald-500/20 bg-[#0c1210]/80 backdrop-blur-sm text-slate-500 shadow-lg shadow-black/20'
                                    }`}>
                                    <node.icon className="w-6 h-6" />
                                </div>
                                <span className={`text-xs font-mono uppercase tracking-widest font-bold ${node.glow ? 'text-emerald-400' : 'text-slate-600'}`}>
                                    {node.label}
                                </span>
                            </motion.div>
                        ))}

                        {/* Animated Data Packet */}
                        <motion.div
                            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_20px_rgba(52,211,153,0.6)] z-20"
                            animate={{ left: ["10%", "90%"] }}
                            transition={{ duration: 4, ease: "linear", repeat: Infinity, repeatDelay: 1 }}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
