"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roles = [
    {
        id: "contributor",
        label: "Data Contributor",
        content: "Simplified forms, minimal noise. See only what you need to provide."
    },
    {
        id: "manager",
        label: "Compliance Manager",
        content: "Full oversight. Validation status, gap analysis, and approvals."
    },
    {
        id: "auditor",
        label: "Auditor / Regulator",
        content: "Read-only verifiable views. Trace every data point to its source evidence."
    }
];

export default function RoleBasedSection() {
    const [activeRole, setActiveRole] = useState(roles[0]);

    return (
        <section className="py-24 bg-transparent border-y border-emerald-500/10">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-100 mb-4">Tailored Experiences</h2>
                    <p className="text-slate-400">The platform adapts to who is looking.</p>
                </div>

                <div className="flex justify-center mb-12">
                    <div className="bg-white/5 p-1 rounded-xl inline-flex gap-1 border border-white/10 shadow-sm backdrop-blur-sm">
                        {roles.map((role) => (
                            <button
                                key={role.id}
                                onClick={() => setActiveRole(role)}
                                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeRole.id === role.id
                                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/40"
                                    : "text-slate-400 hover:text-slate-200"
                                    }`}
                            >
                                {role.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative h-[300px] bg-[#0c1210]/50 rounded-2xl border border-white/5 p-8 overflow-hidden shadow-2xl shadow-black/20">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeRole.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="h-full flex flex-col justify-center items-center text-center"
                        >
                            <h3 className="text-2xl font-bold text-slate-100 mb-4">{activeRole.label} View</h3>
                            <p className="text-emerald-400 text-lg max-w-lg mb-8">{activeRole.content}</p>

                            {/* Abstract UI Representation */}
                            <div className="w-full max-w-md space-y-3 opacity-30">
                                <div className="h-4 bg-slate-500 rounded w-3/4 mx-auto" />
                                <div className="h-4 bg-slate-500 rounded w-1/2 mx-auto" />
                                <div className="h-4 bg-slate-500 rounded w-2/3 mx-auto" />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
