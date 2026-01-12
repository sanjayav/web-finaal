"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, FileSearch, Link } from "lucide-react";

const principles = [
    {
        title: "Compliance First",
        description: "Designed for auditors, regulators, and enterprise governance — not dashboards alone.",
        icon: ShieldCheck
    },
    {
        title: "Evidence-Native",
        description: "Every number, narrative, and KPI is traceable to verifiable evidence.",
        icon: FileSearch
    },
    {
        title: "Blockchain as Infrastructure",
        description: "Blockchain is used where it matters: integrity, immutability, and trust.",
        icon: Link
    }
];

export default function PhilosophySection() {
    return (
        <section className="py-24 bg-transparent border-t border-emerald-500/10">
            <div className="container mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-slate-100 mb-2">Why We Built This</h2>
                    <div className="w-20 h-1 bg-emerald-600 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {principles.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: i * 0.2, duration: 0.8 }}
                            className="bg-[#15201d]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all group shadow-sm hover:shadow-[0_20px_50px_-10px_rgba(16,185,129,0.1)] cursor-default"
                        >
                            <div className="w-12 h-12 bg-emerald-900/40 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-900/60 transition-colors border border-emerald-500/20">
                                <p.icon className="w-6 h-6 text-emerald-400" />
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <h3 className="text-xl font-bold text-slate-100">{p.title}</h3>
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    transition={{ delay: 0.5 + (i * 0.2) }}
                                >
                                    <Check className="w-4 h-4 text-emerald-500" />
                                </motion.div>
                            </div>
                            <p className="text-slate-400 leading-relaxed">
                                {p.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
