"use client";

import React from "react";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { FileText, CheckCircle, Database, Lock, BarChart } from "lucide-react";
import { AuthoringWireframe, ValidationWireframe, PipelineWireframe, AnalyticsWireframe } from "./Wireframes";

const steps = [
    {
        id: "01",
        title: "Authoring Layer",
        desc: "Structured data capture across business units, sites, and modules.",
        Component: AuthoringWireframe,
        icon: FileText
    },
    {
        id: "02",
        title: "Validation Engine",
        desc: "Real-time validation against framework rules (GRI, IFRS, MSX).",
        Component: ValidationWireframe,
        icon: CheckCircle
    },
    {
        id: "03",
        title: "Evidence & Anchoring",
        desc: "Evidence is hashed, bundled, and anchored on-chain.",
        Component: PipelineWireframe,
        icon: Lock
    },
    {
        id: "04",
        title: "Analytics & Gaps",
        desc: "Live gap analysis across reports and categories.",
        Component: AnalyticsWireframe,
        icon: BarChart
    }
];

export default function FlowSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    return (
        <section ref={containerRef} className="py-32 bg-transparent relative overflow-hidden">
            {/* Organic Background Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-900/30 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-900/30 rounded-full blur-[80px] pointer-events-none" />

            <div className="container mx-auto px-6 mb-20 text-center relative z-10">
                <span className="text-emerald-500 font-mono text-xs tracking-widest uppercase mb-4 block font-bold">End-to-End Workflow</span>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-100">From Data to <span className="text-emerald-400">Immutable Proof</span></h2>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="relative border-l border-emerald-500/20 ml-4 md:ml-12 pl-8 md:pl-16 space-y-24">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            {/* Connector Node */}
                            <div className="absolute -left-[41px] md:-left-[73px] top-0 w-6 h-6 md:w-8 md:h-8 bg-[#0f1715] border-2 border-emerald-500 rounded-full flex items-center justify-center z-10 text-emerald-500 text-[10px] md:text-xs font-bold shadow-lg shadow-emerald-900/40">
                                {step.id}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-3">
                                        <step.icon className="w-6 h-6 text-emerald-500" />
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                                        {step.desc}
                                    </p>
                                </div>
                                <div className="rounded-2xl flex items-center justify-center relative group">
                                    <step.Component />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
