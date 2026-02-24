"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/header";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
    ArrowUpRight,
    MapPin,
    Clock,
    Briefcase,
    Globe,
    Heart,
    Zap,
    Shield,
    Leaf,
    Users,
    Code2,
    BarChart3,
    Megaphone,
    ChevronRight,
    Sparkles,
    Quote,
    Send,
    MessageSquare,
    UserCheck,
    Handshake,
    GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════ DATA ═══════════════════════════════════ */

const VALUES = [
    { icon: Leaf, color: "text-emerald-600", bg: "from-emerald-50 to-teal-50 border-emerald-200", title: "Planet First", desc: "Every decision we make is filtered through one question: is this good for the planet?" },
    { icon: Shield, color: "text-blue-600", bg: "from-blue-50 to-indigo-50 border-blue-200", title: "Radical Transparency", desc: "We build trust through openness — with clients, data, and each other. No greenwashing." },
    { icon: Zap, color: "text-amber-600", bg: "from-amber-50 to-orange-50 border-amber-200", title: "Move Fast, Build Right", desc: "Speed without shortcuts. We ship quickly, but never cut corners on quality." },
    { icon: Heart, color: "text-rose-600", bg: "from-rose-50 to-pink-50 border-rose-200", title: "People Over Process", desc: "We hire brilliant people and trust them. Autonomy, ownership and genuine care." },
    { icon: Globe, color: "text-teal-600", bg: "from-teal-50 to-cyan-50 border-teal-200", title: "Think Global", desc: "Built for global scale from day one — our clients span continents and supply chains." },
    { icon: Users, color: "text-violet-600", bg: "from-violet-50 to-purple-50 border-violet-200", title: "Collaborative by Default", desc: "The best ideas come from diverse minds working together in open collaboration." },
];

const TEAM_QUOTES = [
    { quote: "Building Aeiforo isn't just about the tech — it's about creating a company that proves sustainability and growth aren't mutually exclusive.", name: "Sanjay Venkatesh", role: "Product Manager", initials: "SV", gradient: "from-emerald-500 to-teal-600" },
    { quote: "We obsess over quality. Every line of code we write powers compliance for real supply chains — the stakes are high and that's what makes it exciting.", name: "Kishore Kumar", role: "Engineering Lead", initials: "KK", gradient: "from-blue-500 to-indigo-600" },
    { quote: "What drew me to Aeiforo is the clarity of mission. We're not chasing hype — we're building infrastructure the planet actually needs.", name: "Malavika Nair", role: "SDR", initials: "MN", gradient: "from-violet-500 to-purple-600" },
];

const HIRING_STEPS = [
    { icon: Send, title: "Apply", desc: "Submit your CV or portfolio via email. We respond within 48 hours." },
    { icon: MessageSquare, title: "Intro Call", desc: "A 30-min casual conversation about you, your goals, and our mission." },
    { icon: UserCheck, title: "Task / Interview", desc: "A practical task or deep-dive interview relevant to the role." },
    { icon: Handshake, title: "Offer", desc: "Fast decisions — we don't believe in dragging out the process." },
];

type DeptFilter = "All" | "Sales" | "Marketing" | "Internships";

interface Role {
    id: string;
    title: string;
    dept: DeptFilter;
    location: string;
    type: "Full-time" | "Internship";
    remote: boolean;
    new?: boolean;
    desc: string;
}

const ROLES: Role[] = [
    { id: "s1", title: "Sales Representative — India", dept: "Sales", location: "India (Remote)", type: "Full-time", remote: true, new: true, desc: "Drive enterprise sales across the Indian market. Build relationships with manufacturers and brands entering DPP and EPR compliance mandates." },
    { id: "s2", title: "Sales Representative — UK & EU", dept: "Sales", location: "London, UK / EU", type: "Full-time", remote: true, new: true, desc: "Own enterprise accounts across the UK and European market. Sell Aeiforo's compliance platform to brands preparing for EU Digital Product Passport regulation." },
    { id: "m1", title: "Marketing Executive — India", dept: "Marketing", location: "India (Remote)", type: "Full-time", remote: true, new: true, desc: "Own Aeiforo's marketing presence in the Indian market. Drive content, campaigns, events and brand awareness for our sustainability compliance platform." },
    { id: "i1", title: "AI Intern", dept: "Internships", location: "Global / EU / UK / India", type: "Internship", remote: true, new: true, desc: "Work on our Compliance AI module — help build LLM-powered regulatory analysis, risk mapping, and automated disclosure generation." },
    { id: "i2", title: "Data Engineering Intern", dept: "Internships", location: "Global / EU / UK / India", type: "Internship", remote: true, new: true, desc: "Build data pipelines and integrations that power Digital Product Passports. Work with supply chain datasets, ETL processes and cloud infrastructure." },
    { id: "i3", title: "Marketing & Design Intern", dept: "Internships", location: "Global / EU / UK / India", type: "Internship", remote: true, new: true, desc: "Create compelling visual content, social media campaigns and marketing collateral for a fast-growing sustainability tech company." },
    { id: "i4", title: "Blockchain Intern", dept: "Internships", location: "Global / EU / UK / India", type: "Internship", remote: true, new: true, desc: "Design and implement on-chain evidence layers using Merkle proofs and smart contracts for audit-ready sustainability reporting." },
    { id: "i5", title: "Regulatory Expert Intern — Textile", dept: "Internships", location: "Global / EU / UK / India", type: "Internship", remote: true, desc: "Research and map EU textile regulation (ESPR, Ecodesign) into compliance frameworks. Help translate policy into product requirements." },
    { id: "i6", title: "Regulatory Expert Intern — Materials", dept: "Internships", location: "Global / EU / UK / India", type: "Internship", remote: true, desc: "Deep-dive into materials regulation (steel, aluminium, batteries). Map CBAM, REACH and CLP requirements into Aeiforo's compliance engine." },
    { id: "i7", title: "Regulatory Expert Intern — Automotive", dept: "Internships", location: "Global / EU / UK / India", type: "Internship", remote: true, desc: "Analyse automotive sustainability regulation (Euro 7, Battery Regulation, ELV). Translate compliance requirements into digital product passport frameworks." },
];

const DEPT_FILTERS: { label: DeptFilter; icon: React.ReactNode }[] = [
    { label: "All", icon: <Sparkles className="w-3.5 h-3.5" /> },
    { label: "Sales", icon: <Megaphone className="w-3.5 h-3.5" /> },
    { label: "Marketing", icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { label: "Internships", icon: <GraduationCap className="w-3.5 h-3.5" /> },
];

const DEPT_BADGE: Record<string, string> = {
    Sales: "bg-amber-50 text-amber-700 border-amber-200",
    Marketing: "bg-violet-50 text-violet-700 border-violet-200",
    Internships: "bg-blue-50 text-blue-700 border-blue-200",
};

/* ═══════════════════════════════ ANIMATIONS ═══════════════════════════════ */
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

/* ══════════════════════════════════ PAGE ══════════════════════════════════ */
export default function CareersPage() {
    const [dept, setDept] = useState<DeptFilter>("All");
    const filtered = dept === "All" ? ROLES : ROLES.filter((r) => r.dept === dept);

    return (
        <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-200 overflow-x-hidden">
            <Header />

            {/* ═══════════ HERO ═══════════ */}
            <section className="relative pt-40 pb-32 px-6 overflow-hidden">
                {/* Rich background */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50/40" />
                    <div className="absolute top-0 right-0 w-[700px] h-[700px] opacity-30"
                        style={{ background: "radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)" }} />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-20"
                        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)" }} />
                    {/* Animated floating dots */}
                    <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
                        <defs><pattern id="grid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" /></pattern></defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                </div>

                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left copy */}
                        <motion.div variants={stagger} initial="hidden" animate="show">
                            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
                                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest border border-emerald-200 shadow-sm">
                                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" /></span>
                                    We&apos;re Hiring
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-slate-500 text-xs font-medium border border-slate-200 shadow-sm">
                                    <Sparkles className="w-3 h-3 text-amber-500" />
                                    {ROLES.length} open roles
                                </span>
                            </motion.div>

                            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-7 leading-[1.05]">
                                Build for the{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-500">planet.</span>
                                <br />
                                <span className="text-slate-300">Grow your career.</span>
                            </motion.h1>

                            <motion.p variants={fadeUp} className="text-lg text-slate-500 max-w-xl leading-relaxed mb-10">
                                Aeiforo is building the world&apos;s most advanced sustainability compliance infrastructure
                                from <strong className="text-slate-700">Impact Hub London</strong>.
                                Join a mission-driven team where your work has real environmental impact.
                            </motion.p>

                            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                                <a href="#roles" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm transition-all shadow-lg shadow-emerald-200/60 group">
                                    See Open Roles <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                                <a href="#culture" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md text-slate-700 font-bold text-sm transition-all">
                                    Our Culture
                                </a>
                            </motion.div>
                        </motion.div>

                        {/* Right — stat cards */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.7, ease }}
                            className="grid grid-cols-2 gap-4"
                        >
                            {[
                                { n: "London", sub: "Impact Hub, King's Cross", color: "from-emerald-500 to-teal-600", icon: MapPin },
                                { n: "10+", sub: "Open Roles", color: "from-blue-500 to-indigo-600", icon: Briefcase },
                                { n: "100%", sub: "Mission-Driven", color: "from-violet-500 to-purple-600", icon: Heart },
                                { n: "Global", sub: "Remote-First Team", color: "from-amber-500 to-orange-600", icon: Globe },
                            ].map((s, i) => {
                                const Icon = s.icon;
                                return (
                                    <motion.div
                                        key={s.sub}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease }}
                                        className="group relative p-6 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-xl hover:shadow-emerald-100/30 transition-all duration-300"
                                    >
                                        <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-md text-white", s.color)}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <p className="text-2xl font-black text-slate-900 tracking-tight mb-0.5">{s.n}</p>
                                        <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">{s.sub}</p>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ═══════════ FOUNDER SPOTLIGHT ═══════════ */}
            <section id="culture" className="py-24 px-6 bg-gradient-to-b from-white via-slate-50/50 to-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
                        {/* Founder — 2 cols */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}
                            className="lg:col-span-2"
                        >
                            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-5 block">Our Founder</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight tracking-tight">
                                We&apos;re not just building software.{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                                    We&apos;re building accountability.
                                </span>
                            </h2>

                            {/* Founder card */}
                            <div className="relative p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 shadow-sm overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 opacity-10"
                                    style={{ background: "radial-gradient(circle, rgba(16,185,129,0.4) 0%, transparent 70%)" }} />
                                <div className="flex items-center gap-4 mb-4 relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                                        VS
                                    </div>
                                    <div>
                                        <p className="text-xl font-extrabold text-slate-900">Vijay Subramanian</p>
                                        <p className="text-sm text-emerald-600 font-semibold">Founder &amp; CEO</p>
                                    </div>
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed relative z-10">
                                    Vijay founded Aeiforo with a conviction: the climate crisis is a data problem.
                                    With a background spanning enterprise technology and sustainability consulting,
                                    he&apos;s building the infrastructure that makes environmental
                                    accountability transparent, verifiable and impossible to fake.
                                </p>
                            </div>

                            <p className="text-slate-400 text-sm leading-relaxed mt-6">
                                Based at <strong className="text-slate-600">Impact Hub London</strong>, we sit at the intersection
                                of regulation, technology and commerce — building tools the planet actually needs.
                            </p>
                        </motion.div>

                        {/* Team quotes — 3 cols */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}
                            className="lg:col-span-3 flex flex-col gap-4"
                        >
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1 block">From The Team</span>
                            {TEAM_QUOTES.map((q, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, ease }}
                                    className="relative p-6 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100/40 transition-all duration-300 group"
                                >
                                    <Quote className="absolute top-4 right-4 w-7 h-7 text-emerald-100 group-hover:text-emerald-200 transition-colors" />
                                    <p className="text-slate-600 text-[15px] leading-relaxed mb-4 italic pr-8">&ldquo;{q.quote}&rdquo;</p>
                                    <div className="flex items-center gap-3">
                                        <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold text-white bg-gradient-to-br shadow-md", q.gradient)}>
                                            {q.initials}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800 leading-none mb-0.5">{q.name}</p>
                                            <p className="text-xs text-slate-400">{q.role}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ═══════════ IMPACT HUB STRIP ═══════════ */}
            <section className="relative py-20 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <MapPin className="w-5 h-5 text-emerald-200" />
                                <span className="text-sm font-bold uppercase tracking-widest text-emerald-200">Our Home</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 tracking-tight leading-tight">
                                Impact Hub<br /><span className="text-emerald-200">King&apos;s Cross, London</span>
                            </h2>
                            <p className="text-emerald-100/90 text-lg leading-relaxed max-w-lg">
                                One of Europe&apos;s most vibrant sustainability-focused coworking spaces.
                                Surrounded by innovators, changemakers and mission-driven organisations —
                                it&apos;s the perfect environment for the work we do.
                            </p>
                        </div>
                        <div className="relative h-72 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
                            <Image src="/images/team-meeting.png" alt="Our team at Impact Hub London" fill className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-emerald-700">
                                📍 Impact Hub London
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════ VALUES ═══════════ */}
            <section className="py-24 px-6 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center max-w-2xl mx-auto">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3 block">What We Stand For</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                            Our values aren&apos;t a wall poster.
                            <br /><span className="text-slate-300">They&apos;re how we operate.</span>
                        </h2>
                    </motion.div>

                    <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {VALUES.map((v) => {
                            const Icon = v.icon;
                            return (
                                <motion.div key={v.title} variants={fadeUp}
                                    className="group p-7 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-100/40 transition-all duration-300"
                                >
                                    <div className={cn("w-12 h-12 rounded-xl bg-gradient-to-br border flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md", v.bg)}>
                                        <Icon className={cn("w-5 h-5", v.color)} />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-2">{v.title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* ═══════════ HIRING PROCESS ═══════════ */}
            <section className="py-24 px-6 bg-slate-50 border-y border-slate-200">
                <div className="container mx-auto max-w-7xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center max-w-2xl mx-auto">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3 block">How It Works</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                            From application to{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">offer.</span>
                        </h2>
                        <p className="text-slate-400 mt-4 text-base">Simple, transparent, and fast. We respect your time.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {HIRING_STEPS.map((step, i) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, ease }}
                                    className="relative p-6 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100/40 transition-all duration-300 text-center group"
                                >
                                    {/* Step number */}
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center text-[11px] font-bold text-white shadow-md">
                                        {i + 1}
                                    </div>
                                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4 mt-2 group-hover:scale-110 transition-transform">
                                        <Icon className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <h4 className="font-bold text-slate-800 text-base mb-1">{step.title}</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════ OPEN ROLES ═══════════ */}
            <section id="roles" className="py-24 px-6 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3 block">Join Us</span>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                                Open Positions <span className="ml-3 text-2xl font-normal text-slate-300">({ROLES.length})</span>
                            </h2>
                            <p className="text-slate-400 text-sm max-w-sm">
                                Don&apos;t see the right role?{" "}
                                <a href="mailto:careers@aeiforo.co.uk" className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors underline underline-offset-2">
                                    careers@aeiforo.co.uk
                                </a>
                            </p>
                        </div>
                    </motion.div>

                    {/* Filter */}
                    <div className="flex flex-wrap gap-2 mb-8">
                        {DEPT_FILTERS.map(({ label, icon }) => {
                            const count = label === "All" ? ROLES.length : ROLES.filter(r => r.dept === label).length;
                            return (
                                <button key={label} onClick={() => setDept(label)}
                                    className={cn(
                                        "flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold border transition-all duration-200",
                                        dept === label
                                            ? "bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-600 text-white shadow-lg shadow-emerald-200/60"
                                            : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-emerald-300 hover:shadow-sm"
                                    )}>
                                    {icon} {label}
                                    <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-bold", dept === label ? "bg-white/20 text-white" : "bg-slate-100 text-slate-400")}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Roles */}
                    <AnimatePresence mode="wait">
                        <motion.div key={dept} variants={stagger} initial="hidden" animate="show" exit={{ opacity: 0 }} className="flex flex-col gap-3">
                            {filtered.map((role) => (
                                <motion.div key={role.id} variants={fadeUp}
                                    className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100/40 transition-all duration-300"
                                >
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <h3 className="text-base font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{role.title}</h3>
                                            {role.new && (
                                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 text-[10px] font-bold uppercase tracking-widest">New</span>
                                            )}
                                        </div>
                                        <p className="text-slate-500 text-sm leading-relaxed max-w-2xl mb-3">{role.desc}</p>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold uppercase tracking-wide", DEPT_BADGE[role.dept] || "bg-slate-50 text-slate-500 border-slate-200")}>
                                                {role.dept}
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-xs text-slate-400"><MapPin className="w-3 h-3" /> {role.location}</span>
                                            <span className="inline-flex items-center gap-1 text-xs text-slate-400"><Clock className="w-3 h-3" /> {role.type}</span>
                                            {role.remote && <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium"><Globe className="w-3 h-3" /> Remote OK</span>}
                                        </div>
                                    </div>
                                    <a href={`mailto:careers@aeiforo.co.uk?subject=Application: ${role.title}`}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-gradient-to-r hover:from-emerald-600 hover:to-teal-600 hover:border-emerald-600 text-slate-600 hover:text-white text-sm font-bold transition-all duration-200 group/btn flex-shrink-0">
                                        Apply Now <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                    </a>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* ═══════════ CLOSING CTA ═══════════ */}
            <section className="py-24 px-6 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative rounded-3xl overflow-hidden text-center"
                    >
                        {/* Dark gradient bg */}
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950" />
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px]"
                            style={{ background: "radial-gradient(ellipse, rgba(16,185,129,0.15) 0%, transparent 65%)" }} />

                        <div className="relative z-10 py-20 px-8 md:px-20">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
                                <Leaf className="w-3 h-3" /> Purpose-Driven Work
                            </div>
                            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter mb-5 leading-tight">
                                Don&apos;t just want a job.
                                <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-400">
                                    Want to change something.
                                </span>
                            </h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
                                We&apos;re a small team working on problems that genuinely matter to the planet.
                                If that sounds like the kind of work you want to do, we&apos;d love to hear from you.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a href="#roles" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold transition-all shadow-xl shadow-emerald-900/30 group">
                                    View Open Roles <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                                <a href="mailto:careers@aeiforo.co.uk" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/20 text-white font-bold transition-all">
                                    Send a Speculative CV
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
