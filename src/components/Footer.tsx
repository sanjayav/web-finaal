"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#020617] text-white pt-24 pb-8 border-t border-slate-800 relative overflow-hidden">
            {/* Background Texture & Gradients */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-overlay"></div>
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-teal-900/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-[1600px]">
                {/* 1. Header Row: Logo & Mission */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 pb-10 border-b border-slate-800/60">
                    <Link href="/" className="group">
                        {/* Aeiforo Logo - Text fallback styled to look like the logo */}
                        <h2 className="text-3xl font-bold tracking-tighter text-white group-hover:text-emerald-400 transition-colors">
                            aeiforo<span className="text-emerald-500">.</span>
                        </h2>
                    </Link>

                    <div className="mt-6 md:mt-0 text-right md:text-right text-left">
                        <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2 opacity-80">Defining Aeiforo</div>
                        <p className="text-xl md:text-2xl font-light tracking-tight text-slate-300 leading-snug">
                            Autonomous Environmental Intelligence <br className="hidden md:inline" />
                            for <span className="text-white font-medium">Regulation & Optimization</span>
                        </p>
                    </div>
                </div>

                {/* 2. Main Grid: Newsletter & Links */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-24">

                    {/* Left Column: Newsletter (Span 5) - MOVED & STYLED AS CARD */}
                    <div className="lg:col-span-5 relative order-last lg:order-first">
                        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors duration-500"></div>

                            <h3 className="text-2xl font-bold mb-4 relative z-10">Join our newsletter</h3>
                            <p className="text-slate-400 mb-8 leading-relaxed relative z-10 text-sm">
                                Expert insights on Digital Product Passports, ESG compliance, and supply chain transparency.
                            </p>

                            <form className="relative z-10 space-y-4">
                                <div>
                                    <input
                                        type="email"
                                        placeholder="work@email.com"
                                        className="w-full bg-slate-950/50 border border-slate-700 text-white px-5 py-4 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                                    />
                                </div>
                                <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-emerald-900/20">
                                    Subscribe for Updates
                                </button>
                            </form>
                            <p className="text-[10px] text-slate-500 mt-6 relative z-10">
                                By subscribing, you agree to our Privacy Policy. No spam, ever.
                            </p>
                        </div>
                    </div>

                    {/* Right Columns: Navigation (Span 7) */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10 lg:pl-12 pt-4">
                        {/* PLATFORM */}
                        <div className="flex flex-col gap-6">
                            <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Platform</h4>
                            <div className="flex flex-col gap-4">
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Chain of Custody</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Blockchain Reporting</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Compliance AI</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Sustainability Metrics</Link>
                            </div>
                        </div>

                        {/* COMPANY */}
                        <div className="flex flex-col gap-6">
                            <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Company</h4>
                            <div className="flex flex-col gap-4">
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">About Aeiforo</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Careers</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Newsroom</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Contact Sales</Link>
                            </div>
                        </div>

                        {/* RESOURCES */}
                        <div className="flex flex-col gap-6">
                            <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Resources</h4>
                            <div className="flex flex-col gap-4">
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Documentation</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">API Reference</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all">Case Studies</Link>
                                <Link href="#" className="text-slate-400 hover:text-white hover:translate-x-1 transition-all flex items-center gap-2">
                                    Status <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Bottom Bar */}
                <div className="flex flex-col-reverse md:flex-row justify-between items-center pt-8 border-t border-slate-800 gap-6">
                    <div className="text-xs text-slate-500">
                        © {currentYear} Aeiforo Inc. All rights reserved.
                    </div>

                    <div className="flex gap-6">
                        {[
                            { name: "LinkedIn", icon: <ArrowUpRight className="w-4 h-4" /> },
                            { name: "Twitter", icon: <ArrowUpRight className="w-4 h-4" /> },
                            { name: "Terms", icon: null },
                            { name: "Privacy", icon: null }
                        ].map((item, i) => (
                            <Link key={i} href="#" className="text-xs font-medium text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
                                {item.name} {item.icon}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
