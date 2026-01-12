"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ClosingSection() {
    return (
        <section className="py-32 bg-[#064e3b] text-white text-center relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-[#022c22] rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-6 max-w-3xl relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-8 tracking-tight"
                >
                    Built for the <span className="text-emerald-400">Future</span> of Compliance
                </motion.h2>
                <p className="text-xl text-emerald-100/70 mb-12 leading-relaxed">
                    Sustainability reporting is becoming regulated, verified, and enforceable. <br />
                    Our platform is built for that future — today.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="px-8 py-4 bg-white hover:bg-emerald-50 text-emerald-900 rounded-lg font-bold text-lg transition-all w-full sm:w-auto shadow-lg shadow-black/20">
                        Request a Demo
                    </button>
                    <button className="px-8 py-4 bg-transparent border border-white/20 hover:border-white/50 text-white rounded-lg font-bold text-lg transition-all w-full sm:w-auto flex items-center justify-center gap-2">
                        Talk to Us <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}
