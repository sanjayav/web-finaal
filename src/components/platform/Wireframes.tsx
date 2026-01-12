"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Search, Bell, Settings, Menu, ChevronRight } from "lucide-react";

// Common container for 3D tilt effect (Eco Theme - Dark Mode)
const WireframeContainer = ({ children }: { children: React.ReactNode }) => (
    <div className="w-full h-[300px] bg-[#1a2322]/90 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden relative shadow-xl shadow-black/20 group transition-all duration-500 hover:scale-[1.02] hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-900/10">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-30" />
        <div className="relative h-full w-full p-6">
            {children}
        </div>
    </div>
);

export const AuthoringWireframe = () => (
    <WireframeContainer>
        {/* Fake Header */}
        <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-400/80" />
                <div className="w-2 h-2 rounded-full bg-amber-400/80" />
                <div className="w-2 h-2 rounded-full bg-emerald-400/80" />
            </div>
            <div className="h-2 w-24 bg-white/10 rounded-full" />
        </div>

        <div className="flex gap-6 h-full">
            {/* Sidebar */}
            <div className="w-16 flex flex-col gap-3 border-r border-white/5 pr-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-8 w-full rounded bg-white/5" />
                ))}
            </div>

            {/* Main Form Area */}
            <div className="flex-1 space-y-4">
                <div className="flex justify-between items-center mb-4">
                    <div className="h-4 w-32 bg-emerald-500/20 rounded" />
                    <div className="h-6 w-16 bg-emerald-600 rounded text-[10px] text-white flex items-center justify-center shadow-md shadow-emerald-900/20">Save</div>
                </div>

                <div className="space-y-3">
                    <div className="space-y-1">
                        <div className="h-2 w-20 bg-slate-700 rounded" />
                        <div className="h-8 w-full bg-black/20 border border-white/10 rounded flex items-center px-3 shadow-sm">
                            <div className="h-2 w-full bg-white/10 rounded animate-pulse" />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="h-2 w-20 bg-slate-700 rounded" />
                        <div className="h-8 w-full bg-black/20 border border-emerald-500/30 rounded flex items-center px-3 shadow-[0_0_15px_rgba(16,185,129,0.1)] ring-1 ring-emerald-500/10">
                            <span className="w-0.5 h-4 bg-emerald-500 animate-pulse" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </WireframeContainer>
);

export const ValidationWireframe = () => (
    <WireframeContainer>
        <div className="flex items-center justify-between mb-8">
            <div className="flex gap-2">
                <span className="px-2 py-1 bg-emerald-900/40 text-emerald-400 text-[10px] font-medium rounded border border-emerald-500/20">GRI</span>
                <span className="px-2 py-1 bg-teal-900/40 text-teal-400 text-[10px] font-medium rounded border border-teal-500/20">IFRS</span>
            </div>
            <div className="h-2 w-32 bg-white/10 rounded-full" />
        </div>

        <div className="space-y-4">
            {/* Validation Item 1 */}
            <div className="p-3 bg-white/5 border border-emerald-500/30 rounded-lg flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-900/40 flex items-center justify-center">
                        <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    <div className="h-2 w-32 bg-slate-600 rounded" />
                </div>
                <div className="h-4 w-12 bg-emerald-500/20 rounded border border-emerald-500/20" />
            </div>

            {/* Validation Item 2 */}
            <div className="p-3 bg-white/5 border border-white/5 rounded-lg flex items-center justify-between opacity-60">
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center" />
                    <div className="h-2 w-24 bg-slate-700 rounded" />
                </div>
                <div className="h-4 w-12 bg-slate-700 rounded" />
            </div>

            {/* Validation Item 3 */}
            <div className="p-3 bg-white/5 border border-amber-500/30 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-900/40 flex items-center justify-center">
                        <div className="w-1 h-1 bg-amber-500 rounded-full" />
                    </div>
                    <div className="h-2 w-28 bg-slate-600 rounded" />
                </div>
                <div className="h-4 w-16 bg-amber-900/40 rounded border border-amber-500/20 text-[8px] text-amber-500 font-medium flex items-center justify-center">Warning</div>
            </div>
        </div>
    </WireframeContainer>
);

export const AnalyticsWireframe = () => (
    <WireframeContainer>
        <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-[#0c1210]/50 p-4 rounded-xl border border-emerald-500/20">
                <div className="flex justify-between items-start mb-2">
                    <div className="h-2 w-12 bg-emerald-500/20 rounded" />
                    <div className="w-2 h-2 bg-teal-400 rounded-full" />
                </div>
                <div className="relative w-20 h-10 mx-auto overflow-hidden">
                    <div className="absolute bottom-0 w-20 h-20 rounded-full border-[6px] border-teal-500 border-b-0 border-l-0 border-r-0" />
                    <div className="absolute bottom-0 w-20 h-20 rounded-full border-[6px] border-white/10 border-t-0" />
                </div>
                <div className="text-center mt-2 text-xl font-bold text-slate-200">86%</div>
            </div>

            <div className="bg-[#0c1210]/50 p-4 rounded-xl border border-emerald-500/20">
                <div className="flex justify-between items-start mb-2">
                    <div className="h-2 w-16 bg-emerald-500/20 rounded" />
                </div>
                <div className="flex items-end gap-1 h-12 justify-center">
                    <div className="w-2 h-6 bg-emerald-800 rounded-t" />
                    <div className="w-2 h-8 bg-emerald-700 rounded-t" />
                    <div className="w-2 h-12 bg-emerald-500 rounded-t" />
                    <div className="w-2 h-10 bg-emerald-600 rounded-t" />
                    <div className="w-2 h-7 bg-emerald-800 rounded-t" />
                </div>
            </div>
        </div>

        <div className="h-20 bg-[#0c1210]/50 rounded-xl border border-emerald-500/20 p-3 flex items-end justify-between gap-1">
            <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0,40 C20,35 40,10 60,25 S80,5 100,20" fill="none" stroke="#10b981" strokeWidth="2" />
                <path d="M0,40 C20,35 40,10 60,25 S80,5 100,20 L100,40 L0,40 Z" fill="url(#analytics-gradient)" opacity="0.2" />
                <defs>
                    <linearGradient id="analytics-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    </WireframeContainer>
);

export const PipelineWireframe = () => (
    <WireframeContainer>
        <div className="flex items-center justify-between h-full px-4">
            {[
                { label: "Upload", status: "done" },
                { label: "Validation", status: "done" },
                { label: "Anchoring", status: "active" },
                { label: "Report", status: "pending" }
            ].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-3 relative z-10 w-1/4">
                    {/* Line Connector */}
                    {i !== 3 && (
                        <div className={`absolute top-[14px] left-[50%] w-full h-[2px] ${step.status === 'done' ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                    )}

                    <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 bg-[#1a2322] transition-all
                        ${step.status === 'done' ? 'border-emerald-500 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]' :
                            step.status === 'active' ? 'border-emerald-500 text-emerald-400 animate-pulse' : 'border-slate-700 text-slate-600'}
                    `}>
                        {step.status === 'done' ? <Check className="w-4 h-4" /> :
                            step.status === 'active' ? <div className="w-2 h-2 bg-emerald-500 rounded-full" /> :
                                <div className="w-2 h-2 bg-slate-700 rounded-full" />}
                    </div>

                    <span className={`text-[10px] uppercase font-bold tracking-wider ${step.status === 'pending' ? 'text-slate-600' : 'text-slate-400'}`}>
                        {step.label}
                    </span>
                </div>
            ))}
        </div>
    </WireframeContainer>
);
