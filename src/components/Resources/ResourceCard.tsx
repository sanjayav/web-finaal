"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Share2, Heart, Award } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ResourceCardProps {
    type: "linkedin" | "article" | "news";
    title: string;
    description: string;
    date: string;
    imageUrl?: string;
    linkedinUrl?: string;
    stats?: { likes: number; comments?: number };
    tags?: string[];
    author?: string; // For LinkedIn, usually "Aeiforo UK"
}

export default function ResourceCard({
    type,
    title,
    description,
    date,
    imageUrl,
    linkedinUrl = "https://uk.linkedin.com/company/aeiforo-uk", // Default fallback
    stats,
    tags,
    author = "Aeiforo UK"
}: ResourceCardProps) {
    const isLinkedin = type === "linkedin";
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!e.currentTarget) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleMouseEnter = () => setOpacity(1);
    const handleMouseLeave = () => setOpacity(0);

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className={cn(
                "group relative w-full rounded-2xl border border-white/5 bg-[#0a0a0a] overflow-hidden",
                "flex flex-col h-full hover:-translate-y-1 transition-transform duration-300"
            )}
            onClick={() => window.open(linkedinUrl, "_blank")}
        >
            {/* Spotlight Effect */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                style={{
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(16, 185, 129, 0.1), transparent 40%)`
                }}
            />
            {/* Border Glow */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                style={{
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(16, 185, 129, 0.4), transparent 40%)`,
                    maskImage: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
                    maskComposite: "exclude",
                    WebkitMaskComposite: "xor",
                    padding: "1px",
                    borderRadius: "inherit"
                }}
            />

            {/* LinkedIn Header */}
            {isLinkedin && (
                <div className="relative z-20 flex items-center gap-3 p-5 border-b border-white/5 bg-white/[0.02]">
                    <div className="w-10 h-10 rounded-lg bg-emerald-900/40 flex items-center justify-center border border-emerald-500/20">
                        <span className="font-bold text-emerald-400 text-xs">AE</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-200 flex items-center gap-1">
                            {author} <Award className="w-3 h-3 text-blue-400" />
                        </span>
                        <span className="text-xs text-slate-500">{date} • <span className="text-emerald-500/80">Following</span></span>
                    </div>
                    <Linkedin className="ml-auto w-5 h-5 text-[#0077b5] opacity-80" />
                </div>
            )}

            {/* Content Body */}
            <div className="relative z-20 flex-1 flex flex-col">
                {imageUrl && (
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-900">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-60 z-10" />
                        <Image
                            src={imageUrl}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                )}

                <div className="p-6 pt-4 flex-1 flex flex-col">
                    {/* Tags for Non-LinkedIn */}
                    {!isLinkedin && tags && (
                        <div className="flex gap-2 mb-3">
                            {tags.map(tag => (
                                <span key={tag} className="text-[10px] uppercase font-bold tracking-widest text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-sm border border-emerald-500/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <h3 className={cn(
                        "font-bold text-slate-100 mb-3 group-hover:text-emerald-400 transition-colors",
                        isLinkedin ? "text-base leading-snug" : "text-xl lg:text-2xl leading-tight"
                    )}>
                        {title}
                    </h3>

                    <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3">
                        {description}
                    </p>

                    {/* Footer / Stats */}
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                        {isLinkedin ? (
                            <div className="flex items-center gap-4 text-slate-500 text-xs font-medium">
                                <span className="flex items-center gap-1 group-hover:text-red-400 transition-colors"><Heart className="w-3.5 h-3.5" /> {stats?.likes || 120}</span>
                                <span className="flex items-center gap-1 hover:text-white transition-colors">7 comments</span>
                            </div>
                        ) : (
                            <span className="text-xs font-bold text-slate-500">{date}</span>
                        )}

                        <div className="flex items-center gap-3">
                            {/* Magnetic Button simulation */}
                            <div
                                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 transform group-hover:scale-110"
                            >
                                <ArrowUpRight className="w-4 h-4" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
