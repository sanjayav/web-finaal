'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame } from 'framer-motion';
import Image from 'next/image';

const STREAM_TEXT = [
    "GDPR COMPLIANT • ISO 27001 READY • SOC 2 TYPE II • HIPAA ALIGNED •",
    "AUTOMATED EVIDENCE • REAL-TIME AUDIT • ZERO TRUST SECURITY •",
    "GLOBAL JURISDICTIONS • EU AI ACT • NIST FRAMEWORK •",
    "CONTINUOUS MONITORING • VERSION CONTROL • RISK ASSESSMENT •"
];

const COLORS = [
    "bg-cyan-400",
    "bg-blue-500",
    "bg-violet-500",
    "bg-fuchsia-500"
];

export default function ComplianceStream() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    return (
        <section ref={containerRef} className="relative w-full py-24 overflow-hidden bg-white">
            <div className="absolute inset-0 pointer-events-none">
                {/* We create a parallax stack of stripes */}
                {COLORS.map((color, i) => (
                    <Stripe
                        key={i}
                        color={color}
                        index={i}
                        text={STREAM_TEXT[i]}
                        progress={scrollYProgress}
                    />
                ))}
            </div>



            {/* Foreground Text Overlay if needed, or just let the stripes speak */}
        </section>
    );
}

function Stripe({ color, index, text, progress }: { color: string, index: number, text: string, progress: any }) {
    // Parallax Text Animation
    // Alternating directions
    const direction = index % 2 === 0 ? 1 : -1;
    const xRange = [direction * -100 + "%", direction * 20 + "%"]; // Move from offscreen

    // Base X animation for continuous flow + scroll influence
    const baseX = useMotionValue(0);

    useAnimationFrame((t, delta) => {
        let moveBy = direction * (delta / 50);
        baseX.set(baseX.get() + moveBy);
    });

    // Combine scroll speed
    const xScroll = useTransform(progress, [0, 1], ["0%", `${direction * 50}%`]);

    return (
        <div className={`${color} w-full h-24 flex items-center overflow-hidden whitespace-nowrap border-t border-white/10 absolute`} style={{ top: `${index * 6}rem`, width: '120%', left: '-10%', transform: `rotate(${index % 2 === 0 ? 1 : -1}deg)` }}>
            <motion.div
                className="flex text-lg font-bold text-slate-800/20 font-mono tracking-widest uppercase select-none w-full"
                style={{ x: xScroll }}
            >
                {/* Repeat text to fill width */}
                {Array(20).fill(text).map((t, i) => (
                    <span key={i} className="mx-4">{t}</span>
                ))}
            </motion.div>
        </div>
    );
}
