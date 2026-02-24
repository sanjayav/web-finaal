"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Grid3x3,
    LayoutList,
    ArrowUpRight,
    Linkedin,
    BookOpen,
    Newspaper,
    Layers,
    TrendingUp,
    Sparkles,
    Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Header from "@/components/header";
import Footer from "@/components/Footer";
import ResourceCard, { FeaturedResourceCard } from "@/components/Resources/ResourceCard";
import { resources } from "@/data/resources";

type FilterType = "All" | "LinkedIn" | "Article" | "News";

const FILTERS: { label: FilterType; icon: React.ReactNode; count?: number }[] = [
    { label: "All", icon: <Layers className="w-3.5 h-3.5" /> },
    { label: "LinkedIn", icon: <Linkedin className="w-3.5 h-3.5" /> },
    { label: "Article", icon: <BookOpen className="w-3.5 h-3.5" /> },
    { label: "News", icon: <Newspaper className="w-3.5 h-3.5" /> },
];

const STATS = [
    { value: "8+", label: "Resources Published" },
    { value: "3", label: "Content Types" },
    { value: "1K+", label: "LinkedIn Reactions" },
];

// Stagger animation variants
const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function ResourcesPage() {
    const [filter, setFilter] = useState<FilterType>("All");
    const [view, setView] = useState<"grid" | "list">("grid");
    const [query, setQuery] = useState("");

    const featuredItem = resources.find((r) => r.featured) ?? resources[0];

    const filtered = useMemo(() => {
        return resources
            .filter((r) => !r.featured) // featured shown separately
            .filter((r) => {
                if (filter === "All") return true;
                return r.type === filter.toLowerCase();
            })
            .filter((r) => {
                if (!query.trim()) return true;
                const q = query.toLowerCase();
                return (
                    r.title.toLowerCase().includes(q) ||
                    r.description.toLowerCase().includes(q) ||
                    r.tags?.some((t) => t.toLowerCase().includes(q))
                );
            });
    }, [filter, query]);

    return (
        <main className="min-h-screen bg-[#070d0a] text-slate-200 font-sans selection:bg-emerald-500/30">
            <Header />

            {/* ─── HERO ─────────────────────────────────────────────────────────── */}
            <section className="relative pt-44 pb-20 px-6 overflow-hidden">
                {/* bg decorations */}
                <div className="absolute inset-0 pointer-events-none">
                    <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full"
                        style={{ background: "radial-gradient(ellipse, rgba(16,185,129,0.07) 0%, transparent 70%)" }}
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
                    {/* grid */}
                    <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                </div>

                <div className="container mx-auto max-w-7xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {/* eyebrow */}
                        <div className="flex items-center gap-3 mb-7">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/8 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Live Knowledge Hub
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/8 bg-white/3 text-slate-400 text-xs font-medium">
                                <Sparkles className="w-3 h-3 text-amber-400" />
                                Updated weekly
                            </div>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 leading-[0.9]">
                            The{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500">
                                Knowledge
                            </span>
                            <br />
                            Grid.
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed mb-12">
                            Insights, analysis and thinking from the Aeiforo team — covering sustainability compliance, digital product passports, blockchain traceability and beyond.
                        </p>

                        {/* stats row */}
                        <div className="flex flex-wrap gap-8">
                            {STATS.map((s) => (
                                <div key={s.label} className="flex flex-col">
                                    <span className="text-3xl font-black text-white tracking-tight">{s.value}</span>
                                    <span className="text-xs text-slate-500 uppercase tracking-widest font-medium mt-0.5">{s.label}</span>
                                </div>
                            ))}
                            <div className="h-12 w-px bg-white/5 hidden md:block self-center" />
                            <div className="flex items-center gap-2 self-center">
                                <TrendingUp className="w-4 h-4 text-emerald-400" />
                                <span className="text-sm text-slate-400">Growing community of sustainability leaders</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ─── FEATURED ARTICLE ─────────────────────────────────────────────── */}
            <section className="px-6 pb-16">
                <div className="container mx-auto max-w-7xl">
                    <FeaturedResourceCard
                        {...featuredItem}
                        readTime="8 min read"
                    />
                </div>
            </section>

            {/* ─── CONTROLS + GRID ──────────────────────────────────────────────── */}
            <section className="px-6 pb-32">
                <div className="container mx-auto max-w-7xl">

                    {/* Sticky Control Bar */}
                    <div className="sticky top-[72px] z-40 mb-10">
                        <div
                            className="flex flex-col md:flex-row items-stretch md:items-center gap-4 p-3 rounded-2xl"
                            style={{
                                background: "rgba(7,13,10,0.85)",
                                backdropFilter: "blur(20px)",
                                border: "1px solid rgba(255,255,255,0.06)",
                                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                            }}
                        >
                            {/* Filter tabs */}
                            <div className="flex p-1 bg-white/4 rounded-xl gap-0.5">
                                {FILTERS.map(({ label, icon }) => {
                                    const count = label === "All"
                                        ? resources.length
                                        : resources.filter((r) => r.type === label.toLowerCase()).length;
                                    return (
                                        <button
                                            key={label}
                                            onClick={() => setFilter(label)}
                                            className={cn(
                                                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 select-none",
                                                filter === label
                                                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                                                    : "text-slate-400 hover:text-white hover:bg-white/5"
                                            )}
                                        >
                                            {icon}
                                            {label}
                                            <span className={cn(
                                                "text-[10px] px-1.5 py-0.5 rounded-full font-bold",
                                                filter === label ? "bg-white/20 text-white" : "bg-white/5 text-slate-500"
                                            )}>
                                                {count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex items-center gap-3 md:ml-auto">
                                {/* Search */}
                                <div className="relative flex-1 md:w-64">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                                    <input
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        type="text"
                                        placeholder="Search topics…"
                                        className="w-full bg-white/4 border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/40 focus:bg-white/6 transition-all"
                                    />
                                </div>

                                {/* View toggle */}
                                <div className="flex gap-1 bg-white/4 rounded-xl p-1 border border-white/6">
                                    <button
                                        onClick={() => setView("grid")}
                                        className={cn("p-2 rounded-lg transition-all", view === "grid" ? "bg-white/10 text-white" : "text-slate-500 hover:text-slate-300")}
                                        aria-label="Grid view"
                                    >
                                        <Grid3x3 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setView("list")}
                                        className={cn("p-2 rounded-lg transition-all", view === "list" ? "bg-white/10 text-white" : "text-slate-500 hover:text-slate-300")}
                                        aria-label="List view"
                                    >
                                        <LayoutList className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results count */}
                    <div className="flex items-center justify-between mb-6">
                        <p className="text-sm text-slate-500">
                            Showing <span className="text-slate-300 font-semibold">{filtered.length}</span> resource{filtered.length !== 1 ? "s" : ""}
                            {filter !== "All" && <> in <span className="text-emerald-400 font-semibold">{filter}</span></>}
                            {query && <> matching <span className="text-emerald-400 font-semibold">&ldquo;{query}&rdquo;</span></>}
                        </p>
                    </div>

                    {/* Grid / List */}
                    <AnimatePresence mode="wait">
                        {filtered.length === 0 ? (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center py-32 text-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-white/4 border border-white/8 flex items-center justify-center mb-5">
                                    <Search className="w-6 h-6 text-slate-500" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                                <p className="text-slate-500 text-sm max-w-xs">Try a different search term or change the filter.</p>
                                <button
                                    onClick={() => { setQuery(""); setFilter("All"); }}
                                    className="mt-6 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all"
                                >
                                    Clear filters
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key={`${filter}-${view}`}
                                variants={containerVariants}
                                initial="hidden"
                                animate="show"
                                className={cn(
                                    "grid gap-5",
                                    view === "grid"
                                        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                                        : "grid-cols-1 max-w-3xl"
                                )}
                            >
                                {filtered.map((item) => (
                                    <motion.div key={item.id} variants={itemVariants}
                                        className={cn(
                                            view === "grid" && item.colSpan === 2 ? "sm:col-span-2" : "col-span-1"
                                        )}
                                    >
                                        <ResourceCard
                                            {...item}
                                            readTime={item.type === "article" ? "5 min read" : undefined}
                                        />
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* ─── CTA STRIP ────────────────────────────────────────────────── */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mt-24 relative rounded-3xl overflow-hidden"
                        style={{
                            background: "linear-gradient(135deg, #022c22 0%, #0f2027 50%, #022c22 100%)",
                            border: "1px solid rgba(52,211,153,0.15)",
                            boxShadow: "0 0 80px rgba(16,185,129,0.06) inset",
                        }}
                    >
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-500/8 rounded-full blur-2xl pointer-events-none" />

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 p-10 md:p-14">
                            <div className="text-center md:text-left">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
                                    <Linkedin className="w-3 h-3" />
                                    Stay in the loop
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-2">Never miss an update</h3>
                                <p className="text-slate-400 max-w-md leading-relaxed">
                                    Follow Aeiforo on LinkedIn for the latest insights on sustainability compliance, DPP regulation, and green technology.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                                <a
                                    href="https://uk.linkedin.com/company/aeiforo-uk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0a66c2] hover:bg-[#0a5aa0] text-white font-bold text-sm transition-all shadow-lg shadow-blue-900/20 group"
                                >
                                    <Linkedin className="w-4 h-4" />
                                    Follow on LinkedIn
                                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </a>
                                <a
                                    href="mailto:hello@aeiforo.co.uk"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 font-bold text-sm transition-all group"
                                >
                                    <Mail className="w-4 h-4" />
                                    Get in Touch
                                </a>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </section>

            <Footer />
        </main>
    );
}
