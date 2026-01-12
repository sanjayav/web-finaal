"use client";

import Header from "@/components/header";
import Footer from "@/components/Footer";
import ResourceCard from "@/components/Resources/ResourceCard";
import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Grid, LayoutList, Search, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { resources, ResourceItem } from "@/data/resources";

// --- Types ---
type ContentType = "All" | "LinkedIn" | "Article" | "News";


export default function ResourcesPage() {
    const [filter, setFilter] = useState<ContentType>("All");
    const [view, setView] = useState<"grid" | "list">("grid");

    const filteredItems = resources.filter(
        item => filter === "All" ||
            (filter === "LinkedIn" && item.type === "linkedin") ||
            (filter === "Article" && item.type === "article") ||
            (filter === "News" && item.type === "news")
    );

    return (
        <main className="min-h-screen bg-[#020617] text-slate-200 selection:bg-emerald-500/30 font-sans">
            <Header />

            {/* --- HERO SECTION --- */}
            <section className="relative pt-48 pb-32 px-6 overflow-hidden">
                {/* Dynamic Background */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
                    <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-[100px]" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                    {/* Grid Pattern Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
                </div>

                <div className="container mx-auto relative z-10 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            Live Archive
                        </div>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
                            The Knowledge <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Grid.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
                            A curated feed of our latest thinking, industry updates, and engineering breakthroughs.
                            Direct from Aeiforo UK.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* --- CONTROLS & GRID --- */}
            <section className="pb-32 px-6">
                <div className="container mx-auto max-w-7xl">

                    {/* Control Bar */}
                    <div className="sticky top-24 z-40 bg-[#020617]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-4 mb-12 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
                        {/* Tabs */}
                        <div className="flex p-1 bg-white/5 rounded-xl">
                            {["All", "LinkedIn", "Article", "News"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setFilter(tab as ContentType)}
                                    className={cn(
                                        "px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300",
                                        filter === tab
                                            ? "bg-emerald-600 text-white shadow-lg"
                                            : "text-slate-400 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* View Toggles & Search */}
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="relative flex-1 md:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Search topic..."
                                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-all"
                                />
                            </div>
                            <div className="flex gap-1 border-l border-white/10 pl-4">
                                <button
                                    onClick={() => setView("grid")}
                                    className={cn("p-2 rounded-lg transition-colors", view === "grid" ? "bg-white/10 text-white" : "text-slate-500 hover:text-white")}
                                >
                                    <Grid className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setView("list")}
                                    className={cn("p-2 rounded-lg transition-colors", view === "list" ? "bg-white/10 text-white" : "text-slate-500 hover:text-white")}
                                >
                                    <LayoutList className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* MASONRY GRID */}
                    <motion.div
                        className={cn(
                            "grid gap-6",
                            view === "grid"
                                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" // Standard Grid
                                // In a real masonry, we'd use columns, but for simplicity/performance in grid:
                                : "grid-cols-1 max-w-3xl mx-auto" // List View
                        )}
                    >
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, type: "spring" }}
                                className={cn(
                                    // Spanning logic for grid view only
                                    view === "grid" && item.colSpan === 2 ? "md:col-span-2 lg:col-span-2" : "col-span-1"
                                )}
                            >
                                <ResourceCard
                                    type={item.type}
                                    title={item.title}
                                    description={item.description}
                                    date={item.date}
                                    imageUrl={item.imageUrl}
                                    linkedinUrl={item.linkedinUrl}
                                    stats={item.stats}
                                    tags={item.tags}
                                />
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Infinite Scroll / Load More Trigger */}
                    <div className="mt-24 text-center">
                        <p className="text-slate-600 text-sm font-mono mb-4">END OF CURRENT FEED</p>
                        <a
                            href="https://uk.linkedin.com/company/aeiforo-uk"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 rounded-full text-white font-bold hover:bg-emerald-600 hover:border-emerald-600 transition-all duration-300 group"
                        >
                            View All on LinkedIn <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                </div>
            </section>

            <Footer />
        </main>
    );
}
