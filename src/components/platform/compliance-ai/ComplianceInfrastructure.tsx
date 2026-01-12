'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileCode, Globe, Shield, Activity, Search, CheckCircle2 } from 'lucide-react';

const RegulationChip = ({ color, label, delay }: { color: string, label: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay, type: "spring", stiffness: 100 }}
        whileHover={{ scale: 1.05, y: -5 }}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md shadow-sm border border-black/5 ${color} backdrop-blur-sm cursor-default`}
    >
        <div className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
        <span className="text-xs font-semibold tracking-wide opacity-90">{label}</span>
    </motion.div>
);

export default function ComplianceInfrastructure() {
    return (
        <section className="py-32 bg-slate-200 relative overflow-hidden">
            {/* Background Dot Pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                        Compliance tooling, models, and infrastructure. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Deployable anywhere.</span>
                    </h2>
                    <p className="text-lg text-slate-600 font-medium">
                        The audit-ready toolkit for modern enterprises.
                    </p>
                </div>

                <div className="relative w-full aspect-[16/9] md:aspect-[2/1] max-w-5xl mx-auto">
                    {/* Center Dashboard Mockup */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-x-0 top-0 bottom-0 bg-slate-900 rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden flex flex-col md:w-3/4 md:mx-auto z-10"
                    >
                        {/* Fake Browser Header */}
                        <div className="h-10 border-b border-slate-800 bg-slate-950 flex items-center px-4 gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                            </div>
                            <div className="mx-auto text-xs text-slate-500 font-mono">compliance-studio.exe</div>
                        </div>

                        {/* Dashboard Content */}
                        <div className="p-6 grid grid-cols-3 gap-6 h-full text-slate-300">
                            {/* Left Col */}
                            <div className="col-span-1 space-y-4 border-r border-slate-800 pr-6">
                                <div className="space-y-2">
                                    <div className="text-xs uppercase tracking-wider text-slate-500 font-bold">Models</div>
                                    <div className="p-3 bg-slate-800/50 rounded flex items-center justify-between border border-slate-700 hover:border-blue-500/50 transition-colors">
                                        <span className="text-sm font-medium">EU_Reg_v4.2</span>
                                        <Activity className="w-4 h-4 text-green-500" />
                                    </div>
                                    <div className="p-3 bg-slate-800/50 rounded flex items-center justify-between border border-slate-700">
                                        <span className="text-sm font-medium">US_EPA_Pro</span>
                                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                    </div>
                                </div>
                                <div className="pt-4 space-y-2">
                                    <div className="text-xs uppercase tracking-wider text-slate-500 font-bold">Latency</div>
                                    <div className="h-16 flex items-end gap-1">
                                        {[40, 60, 45, 70, 50, 65, 55].map((h, i) => (
                                            <div key={i} className="flex-1 bg-blue-600/20 rounded-t" style={{ height: `${h}%` }}>
                                                <div className={`w-full h-full bg-blue-500 rounded-t opacity-[${h / 100}]`} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Center/Right Col */}
                            <div className="col-span-2 flex flex-col">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold text-white">Live Audit Stream</h3>
                                    <div className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-xs rounded border border-indigo-500/20 flex gap-1 items-center">
                                        <Activity className="w-3 h-3" /> Live
                                    </div>
                                </div>

                                <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs leading-relaxed overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/80 pointer-events-none" />
                                    <div className="opacity-70 space-y-1.5">
                                        <span className="text-blue-400">INFO</span> [2026-01-06 10:42:01] Validating Scope 3 emissions... <span className="text-green-500">OK</span><br />
                                        <span className="text-blue-400">INFO</span> [2026-01-06 10:42:02] Querying VectorDB: "CBAM Annex IV"...<br />
                                        <span className="text-blue-400">INFO</span> [2026-01-06 10:42:02] Match found (Confidence: 98.4%)<br />
                                        <span className="text-yellow-400">WARN</span> [2026-01-06 10:42:03] Missing evidence field: "Verifier_ID"<br />
                                        <span className="text-blue-400">INFO</span> [2026-01-06 10:42:04] Auto-generating remediation plan...<br />
                                        <span className="text-purple-400">EXEC</span> [2026-01-06 10:42:05] Playbook initiated: PB-204.<br />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Floating Elements (Left) */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 md:w-64 z-20 hidden md:flex flex-col gap-4">
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-white p-4 rounded-xl shadow-xl border border-slate-200"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                                    <Globe className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-slate-500 uppercase">Jurisdictions</div>
                                    <div className="text-sm font-bold text-slate-900">Active Monitoring</div>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <RegulationChip color="bg-blue-100 text-blue-700" label="EU" delay={0.1} />
                                <RegulationChip color="bg-red-100 text-red-700" label="USA" delay={0.2} />
                                <RegulationChip color="bg-green-100 text-green-700" label="APAC" delay={0.3} />
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="self-end"
                        >
                            <RegulationChip color="bg-purple-100 text-purple-700" label="AI Act Ready" delay={0.4} />
                        </motion.div>
                    </div>

                    {/* Floating Elements (Right) */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 z-20 hidden md:flex flex-col gap-6 items-start">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="bg-slate-900 text-white p-5 rounded-xl shadow-2xl border border-slate-700"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <Shield className="w-5 h-5 text-emerald-400" />
                                <span className="font-bold text-sm">Evidence Vault</span>
                            </div>
                            <div className="space-y-2">
                                <div className="h-2 w-32 bg-slate-700 rounded-full" />
                                <div className="h-2 w-24 bg-slate-700 rounded-full" />
                            </div>
                            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>Blockchain Anchored</span>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-white px-4 py-3 rounded-lg shadow-lg border border-slate-200 flex items-center gap-3"
                        >
                            <Search className="w-4 h-4 text-slate-400" />
                            <span className="text-sm font-mono text-slate-600">query("emission_factors")</span>
                        </motion.div>
                    </div>

                </div>

            </div>
        </section>
    );
}
