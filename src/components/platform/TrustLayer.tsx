"use client";

import { motion } from "framer-motion";
import { Check, Hash, Database, GitMerge, FileCheck } from "lucide-react";

export default function TrustLayer() {
    return (
        <section className="py-32 bg-slate-50 relative overflow-hidden flex items-center justify-center">
            {/* Spotlight / God Ray Effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-slate-100 to-slate-200"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0f1715] to-transparent opacity-90 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0f1715] to-transparent opacity-90 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6"
                        >
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Blockchain Trust Layer
                        </motion.div>

                        <h2 className="text-5xl md:text-6xl font-extrabold mb-8 text-slate-900 leading-tight">
                            Not "hype". <br />
                            Just <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Immutable Truth</span>.
                        </h2>

                        <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                            We don't put everything on-chain. We seal the <strong>proof</strong>.
                            Anchoring Merkle roots to public ledgers brings auditability without exposing IP.
                        </p>

                        <ul className="space-y-4">
                            {[
                                { text: "Cryptographic Evidence Hashing", desc: "SHA-256 signatures for every document." },
                                { text: "Merkle Tree Aggregation", desc: "Efficient, privacy-preserving bundling." },
                                { text: "Public Chain Anchoring", desc: "Verifiable timestamping on Ethereum/Polygon." }
                            ].map((item, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.15 }}
                                    className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-default"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-500 group-hover:text-white transition-colors flex-shrink-0">
                                        <Check className="w-4 h-4 text-emerald-600 group-hover:text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-sm">{item.text}</h4>
                                        <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    {/* Highly Visual Diagram */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[600px] w-full bg-white rounded-[2rem] border border-slate-200 shadow-2xl shadow-emerald-900/10 overflow-hidden flex flex-col"
                    >
                        {/* Status Bar */}
                        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20 bg-white/80 backdrop-blur-sm border-b border-slate-100">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                <span className="text-[10px] font-bold text-emerald-700 tracking-wider">LIVE NODE STATUS</span>
                            </div>
                        </div>

                        <div className="flex-1 relative flex items-center justify-center pt-20">
                            {/* Background Grid inside Card */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:14px_14px]"></div>

                            {/* The Tree */}
                            <div className="relative z-10 w-full max-w-md h-[400px]">
                                {/* Root Node */}
                                <motion.div
                                    className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30"
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <div className="w-24 h-24 bg-white rounded-2xl border-2 border-emerald-100 shadow-[0_20px_60px_-15px_rgba(16,185,129,0.3)] flex items-center justify-center relative overflown-hidden group">
                                        <div className="absolute inset-0 bg-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <GitMerge className="w-10 h-10 text-emerald-600" />
                                        {/* Ring */}
                                        <div className="absolute inset-0 border-4 border-emerald-500/10 rounded-2xl animate-ping" />
                                    </div>
                                    <div className="bg-emerald-600 text-white px-4 py-1.5 rounded-full font-mono text-xs font-bold shadow-lg shadow-emerald-600/20">
                                        Merkle Root: 0x9f...2a
                                    </div>
                                </motion.div>

                                {/* Connecting Lines (SVG with Motion) */}
                                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                                    <path d="M70,350 C70,180 220,180 220,100" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                                    <path d="M220,350 C220,180 220,180 220,100" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                                    <path d="M370,350 C370,180 220,180 220,100" fill="none" stroke="#e2e8f0" strokeWidth="2" />

                                    {/* Animated Pulses */}
                                    <motion.path
                                        d="M70,350 C70,180 220,180 220,100"
                                        fill="none"
                                        stroke="#10b981"
                                        strokeWidth="2"
                                        strokeDasharray="10 100"
                                        animate={{ strokeDashoffset: [200, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    />
                                    <motion.path
                                        d="M370,350 C370,180 220,180 220,100"
                                        fill="none"
                                        stroke="#10b981"
                                        strokeWidth="2"
                                        strokeDasharray="10 100"
                                        animate={{ strokeDashoffset: [200, 0] }}
                                        transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
                                    />
                                </svg>

                                {/* Leaf Nodes */}
                                <div className="absolute bottom-10 left-0 right-0 flex justify-between px-8">
                                    {['Report A', 'Report B', 'Report C'].map((label, i) => (
                                        <motion.div
                                            key={i}
                                            className="flex flex-col items-center gap-3 relative z-20 group"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5 + (i * 0.1) }}
                                        >
                                            <div className="w-16 h-20 bg-white border border-slate-200 rounded-xl flex items-center justify-center shadow-sm group-hover:-translate-y-1 transition-transform duration-300">
                                                <FileCheck className="w-6 h-6 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                                            </div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</span>

                                            {/* Data Badge */}
                                            <div className="absolute -top-3 -right-3 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-[10px] font-bold text-emerald-700 opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100 border border-emerald-200">
                                                <Check className="w-3 h-3" />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
