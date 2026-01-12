'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileText, MessageSquare, Play, Pause, RefreshCw } from 'lucide-react';
import Image from 'next/image';

const ComplianceHero = () => {
    return (
        <section className="relative w-full min-h-screen bg-slate-950 text-white pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-3xl -z-10 translate-x-1/4 -translate-y-1/4" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-50/50 rounded-full blur-3xl -z-10 -translate-x-1/4 translate-y-1/4" />



            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Left Column: Copy */}
                <div className="flex flex-col gap-8 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            Compliance AI Copilot
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                            All your regulations. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
                                One AI Copilot.
                            </span> <br />
                            Audit-ready answers.
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
                            Search, chat, and generate step-by-step compliance actions with citations, evidence, and versioned regulatory updates.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-wrap gap-4"
                    >
                        <button className="px-8 py-4 bg-white text-slate-950 rounded-xl font-semibold hover:bg-slate-100 transition-all flex items-center gap-2 shadow-lg shadow-white/5 hover:shadow-xl hover:-translate-y-0.5">
                            Request a demo
                            <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="px-8 py-4 bg-slate-900 text-white border border-slate-700 rounded-xl font-semibold hover:bg-slate-800 transition-all flex items-center gap-2">
                            Explore sample questions
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-wrap gap-6 pt-4 border-t border-gray-100"
                    >
                        {[
                            { label: "Regulations indexed", value: "200+" },
                            { label: "Cited answers", value: "100%" },
                            { label: "Workflow playbooks", value: "Unlimited" },
                        ].map((kpi, idx) => (
                            <div key={idx} className="flex flex-col">
                                <span className="text-2xl font-bold">{kpi.value}</span>
                                <span className="text-sm text-slate-500">{kpi.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Right Column: Interactive Demo */}
                <div className="relative z-20 w-full aspect-[4/3] lg:aspect-square">
                    <InteractiveDemo />

                </div>
            </div>
        </section>
    );
};

const Typewriter = ({ text, onComplete }: { text: string; onComplete?: () => void }) => {
    const [displayed, setDisplayed] = useState('');

    useEffect(() => {
        let i = 0;
        setDisplayed(''); // Reset on text change

        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayed(text.substring(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
                onComplete?.();
            }
        }, 20); // Speed of typing
        return () => clearInterval(timer);
    }, [text, onComplete]);

    return <span>{displayed}</span>;
}

const InteractiveDemo = () => {
    const [step, setStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    // Simulation steps
    const conversation = [
        {
            role: 'user',
            text: "We are exporting steel to the EU. What do we need for CBAM reporting?",
            delay: 1000,
        },
        {
            role: 'ai',
            text: "For steel exports to the EU under CBAM, you need to report:",
            details: ["Direct & indirect emissions", "Precursors (ferro-alloys)", "Carbon price paid in origin"],
            citations: ["CBAM Annex IV", "Regulation 2023/956"],
            delay: 4000,
        },
        {
            role: 'user',
            text: "What evidence should I collect from suppliers?",
            delay: 6000,
        },
        {
            role: 'ai',
            text: "Required evidence documents:",
            details: ["Emissions data sheet", "Verification report", "Electricity consumption bills"],
            action: "Generated Checklist",
            delay: 9000,
        },
    ];

    useEffect(() => {
        if (!isPlaying) return;

        // Simple narrative loop
        const timer = setInterval(() => {
            setStep((prev) => (prev + 1) % (conversation.length + 2)); // +2 for pause at end
        }, 5000);

        return () => clearInterval(timer);
    }, [isPlaying]);

    return (
        <div className="relative w-full h-full bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-800 flex flex-col">
            {/* Laptop Header */}
            <div className="h-8 bg-gray-800 flex items-center px-4 gap-2 border-b border-gray-700 w-full shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="ml-auto text-xs text-gray-400 font-mono">compliance-ai-v1.0</div>
            </div>

            {/* Main Interface */}
            <div className="flex-1 flex overflow-hidden bg-gray-950 text-white font-sans">

                {/* Sidebar */}
                <div className="w-16 md:w-64 bg-gray-900 border-r border-gray-800 flex-shrink-0 flex flex-col p-4 gap-4 hidden md:flex">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Regulations</div>
                    {["ESRS E1", "CBAM", "IFRS S2", "GRI 305"].map((reg) => (
                        <div key={reg} className="flex items-center gap-3 p-2 rounded hover:bg-gray-800 cursor-pointer text-sm text-gray-300">
                            <FileText className="w-4 h-4 text-blue-400" />
                            {reg}
                        </div>
                    ))}
                    <div className="mt-auto p-3 bg-gray-800 rounded-lg">
                        <div className="text-xs text-gray-400">Status</div>
                        <div className="text-sm font-semibold text-green-400 flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-400" /> Online
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col relative">
                    {/* Header */}
                    <div className="h-12 border-b border-gray-800 flex items-center px-6 justify-between bg-gray-900/50 backdrop-blur">
                        <span className="font-medium text-sm">Copilot Session #2049</span>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/30">Citation Mode ON</span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-gray-700 text-gray-300">EU Jurisdiction</span>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                        <AnimatePresence mode='wait'>
                            {step >= 0 && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 max-w-2xl">
                                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
                                        <span className="text-xs text-white">U</span>
                                    </div>
                                    <div className="bg-gray-800 rounded-2xl p-4 text-sm text-gray-200">
                                        We are exporting steel to the EU. What do we need for CBAM reporting?
                                    </div>
                                </motion.div>
                            )}

                            {step >= 1 && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 max-w-2xl">
                                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
                                        <span className="text-xs text-white">AI</span>
                                    </div>
                                    <div className="flex flex-col gap-2 w-full">
                                        <div className="bg-gradient-to-br from-gray-800 to-gray-800/80 rounded-2xl p-4 text-sm text-gray-200 border border-gray-700/50">
                                            <p className="mb-2">
                                                <Typewriter text="For steel exports to the EU under CBAM, you must report:" />
                                            </p>
                                            <motion.ul
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 1.5 }}
                                                className="list-disc pl-4 space-y-1 mb-3 text-gray-300"
                                            >
                                                <li>Direct & indirect emissions embedded</li>
                                                <li>Precursors (ferro-alloys, etc.)</li>
                                                <li>Carbon price paid in origin</li>
                                            </motion.ul>
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 2 }}
                                                className="flex gap-2 mt-2"
                                            >
                                                <div className="px-2 py-1 bg-blue-900/30 border border-blue-500/30 text-blue-300 rounded text-xs flex items-center gap-1 cursor-pointer hover:bg-blue-900/50 transition-colors">
                                                    <FileText className="w-3 h-3" /> CBAM Annex IV
                                                </div>
                                                <div className="px-2 py-1 bg-blue-900/30 border border-blue-500/30 text-blue-300 rounded text-xs flex items-center gap-1 cursor-pointer hover:bg-blue-900/50 transition-colors">
                                                    <FileText className="w-3 h-3" /> Reg 2023/956
                                                </div>
                                            </motion.div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step >= 2 && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 max-w-2xl pt-4">
                                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
                                        <span className="text-xs text-white">U</span>
                                    </div>
                                    <div className="bg-gray-800 rounded-2xl p-4 text-sm text-gray-200">
                                        What evidence should I collect from suppliers?
                                    </div>
                                </motion.div>
                            )}

                            {step >= 3 && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 max-w-2xl">
                                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
                                        <span className="text-xs text-white">AI</span>
                                    </div>
                                    <div className="flex flex-col gap-2 w-full">
                                        <div className="bg-gradient-to-br from-gray-800 to-gray-800/80 rounded-2xl p-4 text-sm text-gray-200 border border-gray-700/50">
                                            <p className="mb-3"><Typewriter text="Generating evidence checklist..." /></p>
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 1 }}
                                                className="space-y-2"
                                            >
                                                {[
                                                    "Emissions Data Sheet (Verified)",
                                                    "Electricity Consumption Bills",
                                                    "Production Process Flow"
                                                ].map((item, i) => (
                                                    <div key={i} className="flex items-center gap-2 p-2 bg-gray-900/50 rounded border border-gray-700">
                                                        <div className="w-4 h-4 rounded-full border border-gray-500 flex items-center justify-center">
                                                            <div className="w-2 h-2 rounded-full bg-gray-50" />
                                                        </div>
                                                        <span className="text-xs text-gray-300">{item}</span>
                                                    </div>
                                                ))}
                                            </motion.div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        {step >= 4 && (
                            <div className="flex justify-center pt-8">
                                <button
                                    onClick={() => setStep(0)}
                                    className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors"
                                >
                                    <RefreshCw className="w-3 h-3" /> Replay Demo
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-gray-800 bg-gray-900/50">
                        <div className="bg-gray-800 rounded-lg h-10 flex items-center px-3 text-gray-500 text-sm">
                            Ask about any regulation...
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComplianceHero;
