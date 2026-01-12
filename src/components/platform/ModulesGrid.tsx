"use client";

import { motion } from "framer-motion";
import { BookOpen, HelpCircle, Archive, BarChart2, ShieldCheck, FileText } from "lucide-react";

const modules = [
    { title: "Framework Engine", desc: "GRI, IFRS S1/S2, MSX. Versioned & auditable.", icon: BookOpen },
    { title: "Questionnaire Engine", desc: "Structured disclosures with field-level guidance.", icon: HelpCircle },
    { title: "Evidence Library", desc: "IPFS-pinned, re-usable across frameworks.", icon: Archive },
    { title: "Analytics & Gap Engine", desc: "Coverage, risk, and readiness analysis.", icon: BarChart2 },
    { title: "Verification Center", desc: "Proof bundle verification & on-chain integrity.", icon: ShieldCheck },
    { title: "Report Builder", desc: "Regulator-ready outputs. Versioned & approved.", icon: FileText },
];

export default function ModulesGrid() {
    return (
        <section className="py-24 bg-transparent">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-slate-100 mb-16">Platform Modules</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {modules.map((mod, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ scale: 1.02, borderColor: "rgba(16,185,129,0.4)" }}
                            className="bg-white/5 p-8 rounded-xl border border-white/5 cursor-pointer group hover:shadow-xl hover:shadow-emerald-900/10 transition-all backdrop-blur-sm"
                        >
                            <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4 text-emerald-500 group-hover:bg-emerald-900/50 transition-colors border border-emerald-500/20">
                                <mod.icon className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-100 mb-2">{mod.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{mod.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
