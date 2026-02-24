"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Heart, MessageCircle, Clock, BookOpen, Newspaper, Zap } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface ResourceCardProps {
    type: "linkedin" | "article" | "news";
    title: string;
    description: string;
    date: string;
    imageUrl?: string;
    linkedinUrl?: string;
    stats?: { likes: number; comments?: number };
    tags?: string[];
    author?: string;
    featured?: boolean;
    readTime?: string;
}

const TYPE_CONFIG = {
    linkedin: {
        label: "LinkedIn",
        icon: Linkedin,
        color: "text-[#0a66c2]",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
        badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    article: {
        label: "Article",
        icon: BookOpen,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
        badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    news: {
        label: "News",
        icon: Newspaper,
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
        badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
};

// ─── Featured Card (full-width hero layout) ─────────────────────────────────
export function FeaturedResourceCard(props: ResourceCardProps) {
    const { title, description, date, imageUrl, linkedinUrl, tags, readTime } = props;
    const cfg = TYPE_CONFIG[props.type];
    const TypeIcon = cfg.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => window.open(linkedinUrl || "#", "_blank")}
            className="group relative w-full rounded-3xl overflow-hidden cursor-pointer bg-[#0a0f0d] border border-white/5 hover:border-emerald-500/20 transition-all duration-500"
            style={{ boxShadow: "0 0 0 1px rgba(52,211,153,0.04), 0 32px 80px rgba(0,0,0,0.5)" }}
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[420px]">
                {/* LEFT: content */}
                <div className="relative z-10 flex flex-col justify-between p-10 lg:p-14">
                    {/* decorative blob */}
                    <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative">
                        <div className="flex items-center gap-3 mb-6">
                            <span className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest", cfg.badge)}>
                                <TypeIcon className="w-3 h-3" />
                                {cfg.label}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-xs text-slate-400">
                                <Zap className="w-3 h-3 text-emerald-500" />
                                Featured
                            </span>
                        </div>
                        {tags && tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-5">
                                {tags.map(t => (
                                    <span key={t} className="text-[10px] uppercase tracking-widest font-bold text-emerald-500/70 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded-sm">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        )}
                        <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight mb-4 group-hover:text-emerald-300 transition-colors duration-300">
                            {title}
                        </h2>
                        <p className="text-slate-400 text-base leading-relaxed line-clamp-3">{description}</p>
                    </div>

                    <div className="relative flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span>{date}</span>
                            {readTime && (
                                <>
                                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{readTime}</span>
                                </>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-bold text-emerald-400 group-hover:gap-3 transition-all">
                            Read More <ArrowUpRight className="w-4 h-4" />
                        </div>
                    </div>
                </div>

                {/* RIGHT: image */}
                <div className="relative min-h-[260px] lg:min-h-auto overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f0d] via-[#0a0f0d]/40 to-transparent z-10 lg:block hidden" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/80 to-transparent z-10 lg:hidden" />
                    {imageUrl ? (
                        <Image
                            src={imageUrl}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-emerald-950 to-teal-950" />
                    )}
                </div>
            </div>
        </motion.div>
    );
}

// ─── Standard Card ───────────────────────────────────────────────────────────
export default function ResourceCard(props: ResourceCardProps) {
    const { type, title, description, date, imageUrl, linkedinUrl, stats, tags, author = "Aeiforo UK", readTime } = props;
    const cfg = TYPE_CONFIG[type];
    const TypeIcon = cfg.icon;
    const isLinkedin = type === "linkedin";

    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => window.open(linkedinUrl || "#", "_blank")}
            className="group relative flex flex-col w-full h-full rounded-2xl overflow-hidden cursor-pointer bg-[#0c1410] border border-white/5 hover:border-emerald-500/20 transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.3)" }}
        >
            {/* Spotlight */}
            <div
                className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                style={{
                    opacity: hovered ? 1 : 0,
                    background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16,185,129,0.08), transparent 70%)`,
                }}
            />
            {/* Border glow on hover */}
            <div
                className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 rounded-2xl"
                style={{
                    opacity: hovered ? 1 : 0,
                    background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16,185,129,0.25), transparent 60%)`,
                    WebkitMaskImage: "linear-gradient(black,black) content-box, linear-gradient(black,black)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    padding: "1px",
                    borderRadius: "inherit",
                }}
            />

            {/* Image */}
            {imageUrl && (
                <div className="relative w-full aspect-[16/9] overflow-hidden flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1410] to-transparent opacity-70 z-10" />
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* type badge overlay on image */}
                    <div className="absolute top-3 left-3 z-20">
                        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm", cfg.badge)}>
                            <TypeIcon className="w-3 h-3" />
                            {cfg.label}
                        </span>
                    </div>
                </div>
            )}

            {/* LinkedIn author strip */}
            {isLinkedin && !imageUrl && (
                <div className="relative z-20 flex items-center gap-3 px-5 pt-5 pb-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-900/50 flex items-center justify-center border border-emerald-500/20 flex-shrink-0">
                        <span className="font-black text-emerald-400 text-[10px] tracking-wider">AE</span>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-200 leading-none mb-0.5">{author}</p>
                        <p className="text-[11px] text-slate-500">{date} · <span className="text-emerald-500/80">Following</span></p>
                    </div>
                    <Linkedin className="ml-auto w-4 h-4 text-[#0a66c2]/70 flex-shrink-0" />
                </div>
            )}

            {/* Body */}
            <div className="relative z-20 flex flex-col flex-1 p-5 pt-4">
                {/* Tags (articles/news without image) */}
                {!imageUrl && !isLinkedin && tags && tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                        <span className={cn("inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest border px-2 py-0.5 rounded-sm", cfg.badge)}>
                            <TypeIcon className="w-2.5 h-2.5" />{cfg.label}
                        </span>
                        {tags.map(t => (
                            <span key={t} className="text-[10px] uppercase tracking-widest font-bold text-slate-500 bg-white/5 border border-white/8 px-2 py-0.5 rounded-sm">
                                {t}
                            </span>
                        ))}
                    </div>
                )}

                <h3 className={cn(
                    "font-bold text-slate-100 mb-2.5 group-hover:text-emerald-300 transition-colors duration-200 leading-snug",
                    isLinkedin ? "text-[14px]" : "text-[17px]"
                )}>
                    {title}
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed line-clamp-3 flex-1">{description}</p>

                {/* Footer */}
                <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between">
                    {isLinkedin && stats ? (
                        <div className="flex items-center gap-3 text-slate-500 text-xs">
                            <span className="flex items-center gap-1 group-hover:text-rose-400 transition-colors">
                                <Heart className="w-3.5 h-3.5" /> {stats.likes}
                            </span>
                            {stats.comments !== undefined && (
                                <span className="flex items-center gap-1">
                                    <MessageCircle className="w-3.5 h-3.5" /> {stats.comments}
                                </span>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span>{date}</span>
                            {readTime && <><span className="w-0.5 h-0.5 rounded-full bg-slate-600" /><span className="flex items-center gap-1"><Clock className="w-3 h-3" />{readTime}</span></>}
                        </div>
                    )}
                    <div className="w-7 h-7 rounded-full bg-white/4 flex items-center justify-center text-slate-500 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
