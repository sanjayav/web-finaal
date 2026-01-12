"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Factory, Scan, Globe, Shield, Package, Database, CheckCircle } from "lucide-react";

// Premium motion tokens
const easePrimary = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: easePrimary as any }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

export default function IntelligenceSection() {
    return (
        <>
            <section className="py-32 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03]">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, var(--primary-green) 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }} />
                </div>

                <div className="container mx-auto px-8 relative z-10">
                    {/* Section Header */}
                    <div className="text-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-6"
                        >
                            <span className="text-sm font-bold tracking-widest text-[var(--primary-green)] uppercase">
                                PLATFORM CAPABILITIES
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-5xl lg:text-6xl font-bold mb-6"
                        >
                            Enterprise <span className="text-[var(--primary-green)]">Supply Chain Intelligence</span><br />
                            Powered by Advanced Traceability
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
                        >
                            Transform supply chain opacity into competitive advantage. Aeiforo&apos;s enterprise-grade platform delivers six-dimensional (6D) traceability intelligence across textile, leather, and footwear value chains—enabling brands to meet regulatory requirements, mitigate risks, and unlock new revenue streams through proven transparency.
                        </motion.p>
                    </div>

                    {/* Solutions Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Fiber-to-Retail Traceability (FTR)",
                                description: "Establish end-to-end provenance for premium materials with our proprietary FiberCoins technology. Real-time tracking from raw fiber to finished product enables verified sustainability claims and premium positioning.",
                                icon: Factory,
                                gradient: "from-blue-500 via-blue-600 to-cyan-500",
                                accentColor: "bg-blue-500",
                                illustration: "fiber"
                            },
                            {
                                title: "Supply Chain Discovery (SCD)",
                                description: "Rapidly map existing supply networks with product-backwards traceability. Identify hidden risks, validate supplier claims, and achieve comprehensive tier-2 and tier-3 visibility for conventional materials—without disrupting current operations.",
                                icon: Scan,
                                gradient: "from-purple-500 via-purple-600 to-pink-500",
                                accentColor: "bg-purple-500",
                                illustration: "discovery"
                            },
                            {
                                title: "Supply Chain Mapping (SCM)",
                                description: "Accelerate visibility deployment through strategic tier-1 engagement. Our intelligent mapping engine captures complete multi-tier supply chain data while minimizing operational overhead—delivering enterprise-wide transparency in weeks, not years.",
                                icon: Globe,
                                gradient: "from-green-500 via-emerald-600 to-teal-500",
                                accentColor: "bg-green-500",
                                illustration: "mapping"
                            },
                            {
                                title: "Intelligent Risk & Compliance Engine",
                                description: "Proactively safeguard brand reputation and regulatory compliance with AI-powered risk intelligence. Continuous monitoring flags material integrity, entity-level, and geopolitical risks—enabling decisive action before issues escalate.",
                                icon: Shield,
                                gradient: "from-orange-500 via-red-500 to-pink-500",
                                accentColor: "bg-orange-500",
                                illustration: "compliance"
                            }
                        ].map((solution, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15, duration: 0.6, type: "spring" }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="group relative"
                            >
                                <div className="relative h-full bg-white rounded-3xl p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-gray-200 overflow-hidden">
                                    {/* Gradient Background on Hover */}
                                    <motion.div
                                        className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                                    />

                                    {/* Animated Corner Accent */}
                                    <motion.div
                                        className={`absolute top-0 right-0 w-32 h-32 ${solution.accentColor} opacity-10 rounded-bl-full`}
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [0.1, 0.2, 0.1]
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            delay: index * 0.5
                                        }}
                                    />

                                    <div className="relative z-10">
                                        {/* Icon Section */}
                                        <motion.div
                                            className="mb-8 flex items-center gap-6"
                                            whileHover={{ x: 5 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {/* Animated Icon */}
                                            <motion.div
                                                className={`w-20 h-20 bg-gradient-to-br ${solution.gradient} rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden`}
                                                animate={{
                                                    rotate: [0, 5, -5, 0],
                                                    scale: [1, 1.05, 1]
                                                }}
                                                transition={{
                                                    duration: 4,
                                                    repeat: Infinity,
                                                    delay: index * 0.3
                                                }}
                                            >
                                                {/* Shimmer Effect */}
                                                <motion.div
                                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                                    animate={{
                                                        x: ["-200%", "200%"]
                                                    }}
                                                    transition={{
                                                        duration: 3,
                                                        repeat: Infinity,
                                                        repeatDelay: 2,
                                                        delay: index * 0.5
                                                    }}
                                                />
                                                <solution.icon className="w-10 h-10 text-white relative z-10" />

                                                {/* Pulse Ring */}
                                                <motion.div
                                                    className="absolute inset-0 border-2 border-white rounded-2xl"
                                                    animate={{
                                                        scale: [1, 1.3],
                                                        opacity: [0.5, 0]
                                                    }}
                                                    transition={{
                                                        duration: 2,
                                                        repeat: Infinity,
                                                        delay: index * 0.4
                                                    }}
                                                />
                                            </motion.div>

                                            {/* Decorative Elements */}
                                            <div className="flex flex-col gap-2">
                                                {[...Array(3)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        className={`h-1 ${solution.accentColor} rounded-full`}
                                                        style={{ width: `${60 - i * 15}px` }}
                                                        initial={{ scaleX: 0, originX: 0 }}
                                                        whileInView={{ scaleX: 1 }}
                                                        transition={{ delay: 0.3 + index * 0.15 + i * 0.1, duration: 0.5 }}
                                                    />
                                                ))}
                                            </div>
                                        </motion.div>

                                        {/* Content */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.3 + index * 0.1 }}
                                        >
                                            <h3 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-[var(--primary-green)] transition-colors">
                                                {solution.title}
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed text-lg">
                                                {solution.description}
                                            </p>
                                        </motion.div>
                                    </div>

                                    {/* Floating Particles */}
                                    {[...Array(3)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className={`absolute w-2 h-2 ${solution.accentColor} rounded-full opacity-20`}
                                            style={{
                                                left: `${20 + i * 30}%`,
                                                top: `${30 + i * 20}%`,
                                            }}
                                            animate={{
                                                y: [0, -20, 0],
                                                opacity: [0.2, 0.5, 0.2],
                                                scale: [1, 1.5, 1]
                                            }}
                                            transition={{
                                                duration: 3 + i,
                                                repeat: Infinity,
                                                delay: i * 0.5 + index * 0.2
                                            }}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Bottom Stats/Info Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {[
                            { number: "3", label: "Industry Verticals Covered", icon: Package },
                            { number: "Tier 1-5", label: "Supply Chain Depth", icon: Database },
                            { number: "EU DPP", label: "Regulatory Ready", icon: CheckCircle }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-[var(--primary-green)]/30 transition-all text-center group cursor-pointer"
                            >
                                <motion.div
                                    animate={{
                                        rotate: [0, 360],
                                        scale: [1, 1.1, 1]
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: i * 0.3
                                    }}
                                >
                                    <stat.icon className="w-8 h-8 mx-auto mb-3 text-[var(--primary-green)] group-hover:scale-110 transition-transform" />
                                </motion.div>
                                <div className="text-4xl font-bold text-[var(--primary-green)] mb-2">{stat.number}</div>
                                <div className="text-gray-600 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section className="py-32 bg-black text-white relative overflow-hidden" >
                <div className="container mx-auto px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        {/* Left Text */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <motion.span variants={fadeUp} className="text-[var(--primary-green)] font-bold tracking-widest text-sm mb-4 block">
                                CAPTURE
                            </motion.span>
                            <motion.h2 variants={fadeUp} className="text-5xl font-bold mb-8">
                                Collect and unify product data from all sources, in any format
                            </motion.h2>
                            <motion.p variants={fadeUp} className="text-xl text-gray-400 mb-12">
                                With +90 system integrations, Aeiforo delivers a comprehensive solution to manage all product data in a single view – from core product data to materials, certifications and lifecycle events.
                            </motion.p>
                        </motion.div>

                        {/* Right Visual - Steel Genealogy Graph */}
                        <div className="relative h-[700px] flex items-center justify-center" style={{ perspective: "2000px" }}>

                            {/* Steel Genealogy Flow: Heat → Slabs → Coils */}
                            <div className="relative w-full h-full flex flex-col items-center justify-center gap-24">

                                {/* Top Level: Heat */}
                                <motion.div
                                    initial={{ opacity: 0, y: -50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="relative z-30"
                                >
                                    <motion.div
                                        className="relative"
                                        whileHover={{ scale: 1.1, rotateY: 5 }}
                                        animate={{
                                            y: [0, -10, 0]
                                        }}
                                        transition={{
                                            y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                                        }}
                                    >
                                        <div className="w-64 h-32 bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 rounded-2xl shadow-2xl border-2 border-orange-300/50 backdrop-blur-sm relative overflow-hidden cursor-pointer">
                                            {/* Glow effect */}
                                            <motion.div
                                                className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 to-transparent"
                                                animate={{
                                                    rotate: [0, 360]
                                                }}
                                                transition={{
                                                    duration: 8,
                                                    repeat: Infinity,
                                                    ease: "linear"
                                                }}
                                            />

                                            <div className="relative z-10 flex flex-col items-center justify-center h-full p-4">
                                                <div className="w-16 h-16 rounded-full overflow-hidden mb-2 border-2 border-white/30">
                                                    <Image
                                                        src="/images/steel-heat.png"
                                                        alt="Molten Steel Heat"
                                                        width={64}
                                                        height={64}
                                                        className="object-cover w-full h-full"
                                                    />
                                                </div>
                                                <div className="text-white text-xl font-bold">Heat JSW-HRC-0925</div>
                                                <div className="text-orange-100 text-xs">150,000 kg • 34% rec</div>
                                            </div>

                                            {/* Pulse ring */}
                                            <motion.div
                                                className="absolute inset-0 border-2 border-orange-300 rounded-2xl"
                                                animate={{
                                                    scale: [1, 1.15, 1],
                                                    opacity: [0.5, 0, 0.5]
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity
                                                }}
                                            />
                                        </div>
                                    </motion.div>

                                    {/* Status indicator */}
                                    <motion.div
                                        className="absolute -top-3 -right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            boxShadow: [
                                                "0 0 0 0 rgba(34, 197, 94, 0.4)",
                                                "0 0 0 10px rgba(34, 197, 94, 0)",
                                            ]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity
                                        }}
                                    >
                                        <CheckCircle className="w-5 h-5 text-white" />
                                    </motion.div>
                                </motion.div>

                                {/* Connection lines from Heat to Slabs */}
                                <div className="absolute top-[28%] left-1/2 -translate-x-1/2 z-10">
                                    {[-60, 0, 60].map((offset, idx) => (
                                        <motion.div
                                            key={idx}
                                            className="absolute w-0.5 h-20 bg-gradient-to-b from-[var(--primary-green)] to-transparent origin-top"
                                            style={{
                                                left: `${offset}px`,
                                                transformOrigin: "top"
                                            }}
                                            initial={{ scaleY: 0, opacity: 0 }}
                                            whileInView={{ scaleY: 1, opacity: 0.6 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.8, delay: 0.5 + idx * 0.1 }}
                                        >
                                            {/* Animated data particle */}
                                            <motion.div
                                                className="absolute w-2 h-2 bg-[var(--primary-green)] rounded-full left-1/2 -translate-x-1/2"
                                                animate={{
                                                    y: [0, 80, 0],
                                                    opacity: [0, 1, 0]
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                    delay: idx * 0.4
                                                }}
                                            />
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Middle Level: Slabs */}
                                <div className="relative flex gap-6 z-20">
                                    {["Slab #1", "Slab #2"].map((slab, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.6, delay: 0.8 + idx * 0.15 }}
                                            whileHover={{ scale: 1.05, y: -5 }}
                                        >
                                            <div className="w-48 h-28 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-xl border border-blue-300/50 relative overflow-hidden cursor-pointer">
                                                <motion.div
                                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                                    animate={{
                                                        x: ["-200%", "200%"]
                                                    }}
                                                    transition={{
                                                        duration: 3,
                                                        repeat: Infinity,
                                                        delay: idx * 1.5
                                                    }}
                                                />

                                                <div className="relative z-10 flex flex-col items-center justify-center h-full p-3">
                                                    <div className="w-14 h-14 rounded-lg overflow-hidden mb-1 border border-white/20">
                                                        <Image
                                                            src="/images/steel-slab.png"
                                                            alt="Steel Slab"
                                                            width={56}
                                                            height={56}
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <div className="text-white text-base font-bold">{slab}</div>
                                                    <div className="text-blue-100 text-xs">75,000 kg</div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Connection lines from Slabs to Coils */}
                                <div className="absolute top-[60%] left-1/2 -translate-x-1/2 z-10 w-full">
                                    {[
                                        { from: -70, to: -140 },
                                        { from: -70, to: -40 },
                                        { from: -70, to: 60 },
                                        { from: 70, to: -60 },
                                        { from: 70, to: 40 },
                                        { from: 70, to: 140 }
                                    ].map((line, idx) => (
                                        <motion.svg
                                            key={idx}
                                            className="absolute top-0 left-1/2 -translate-x-1/2 overflow-visible"
                                            width="400"
                                            height="100"
                                            style={{ pointerEvents: "none" }}
                                        >
                                            <motion.line
                                                x1={200 + line.from}
                                                y1="0"
                                                x2={200 + line.to}
                                                y2="80"
                                                stroke="rgba(98, 173, 54, 0.4)"
                                                strokeWidth="2"
                                                initial={{ pathLength: 0 }}
                                                whileInView={{ pathLength: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.8, delay: 1 + idx * 0.1 }}
                                            />
                                        </motion.svg>
                                    ))}
                                </div>

                                {/* Bottom Level: Coils */}
                                <div className="relative flex gap-4 z-20">
                                    {["Coil HRC-001", "Coil HRC-002", "Coil HRC-003"].map((coil, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 50 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.6, delay: 1.2 + idx * 0.1 }}
                                            whileHover={{ scale: 1.08, rotateY: 5 }}
                                        >
                                            <div className="w-36 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg shadow-lg border border-purple-300/50 relative overflow-hidden cursor-pointer">
                                                <motion.div
                                                    className="absolute top-2 right-2 w-1.5 h-1.5 bg-green-400 rounded-full"
                                                    animate={{
                                                        scale: [1, 1.5, 1],
                                                        opacity: [0.5, 1, 0.5]
                                                    }}
                                                    transition={{
                                                        duration: 1.5,
                                                        repeat: Infinity,
                                                        delay: idx * 0.3
                                                    }}
                                                />

                                                <div className="relative z-10 flex flex-col items-center justify-center h-full p-2">
                                                    <div className="w-12 h-12 rounded-full overflow-hidden mb-1 border border-white/20">
                                                        <Image
                                                            src="/images/steel-coil.png"
                                                            alt="Steel Coil"
                                                            width={48}
                                                            height={48}
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <div className="text-white text-xs font-bold">{coil}</div>
                                                    <div className="text-purple-100 text-[10px]">25,000 kg</div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Floating data particles */}
                                {[...Array(15)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute w-1 h-1 bg-[var(--primary-green)]/40 rounded-full"
                                        style={{
                                            left: `${20 + Math.random() * 60}%`,
                                            top: `${10 + Math.random() * 80}%`,
                                            transform: 'translateZ(0)' // Hardware acceleration
                                        }}
                                        animate={{
                                            y: [0, -30, 0],
                                            opacity: [0, 0.6, 0],
                                            scale: [0, 1.2, 0]
                                        }}
                                        transition={{
                                            duration: 3 + Math.random() * 2,
                                            repeat: Infinity,
                                            delay: Math.random() * 2,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
