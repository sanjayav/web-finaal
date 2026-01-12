"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Globe, Leaf, FileText, Package, DollarSign, Shield, Users, Recycle } from "lucide-react";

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

export default function HeroSection() {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

    return (
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-[#1a2b5c] via-[#2d4a8c] to-[#4a6bb5]">
            {/* Animated Background Lines */}
            <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute h-px bg-white/10"
                        style={{
                            top: `${20 + i * 12}%`,
                            left: 0,
                            right: 0,
                        }}
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 2, delay: i * 0.1 }}
                    />
                ))}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={`v-${i}`}
                        className="absolute w-px bg-white/10"
                        style={{
                            left: `${15 + i * 15}%`,
                            top: 0,
                            bottom: 0,
                        }}
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{ duration: 2, delay: 0.5 + i * 0.1 }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                    >
                        <motion.h1 variants={fadeUp} className="text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] text-white">
                            EU Digital Product <br />
                            <span className="text-[var(--secondary-lime-green)]">Passport</span>
                        </motion.h1>

                        <motion.p variants={fadeUp} className="text-xl text-white/80 mb-10 leading-relaxed max-w-xl">
                            All the tools you need to prepare for the EU&apos;s upcoming Digital Product Passport regulation.
                        </motion.p>

                        <motion.a
                            href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024R1781&qid=1719580391746"
                            target="_blank"
                            rel="noopener noreferrer"
                            variants={fadeUp}
                            className="inline-block px-8 py-4 bg-[var(--secondary-lime-green)] text-black rounded-xl font-bold hover:bg-[var(--primary-green)] transition-all shadow-xl hover:scale-105 cursor-pointer"
                        >
                            Know the Regulation
                        </motion.a>
                    </motion.div>

                    {/* Right Visual - 3D Vest with 8 Surrounding Info Cards */}
                    <motion.div
                        className="relative h-[800px] w-full flex items-center justify-center"
                        style={{ y, opacity }}
                    >
                        {/* Center 3D Vest Image - AT THE EXACT INTERSECTION */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 z-20 flex items-center justify-center"
                            style={{
                                x: "-50%",
                                y: "-50%"
                            }}
                            initial={{ scale: 0.8, opacity: 0, rotateY: -30 }}
                            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                            transition={{ duration: 1.2, ease: easePrimary as any }}
                        >
                            <motion.div
                                animate={{
                                    y: [0, -20, 0],
                                    rotateY: [0, 8, 0, -8, 0],
                                    rotateX: [0, 2, 0, -2, 0],
                                }}
                                transition={{
                                    duration: 8,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                style={{
                                    transformStyle: "preserve-3d",
                                    perspective: "1500px"
                                }}
                            >
                                {/* Vest Container - EXACTLY CENTERED */}
                                <div className="relative w-[500px] h-[500px] flex items-center justify-center">
                                    {/* 3D Glow Behind Object */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-green)]/20 via-transparent to-[var(--secondary-lime-green)]/20 blur-3xl rounded-full scale-75"></div>

                                    {/* The Vest Object - AT CENTER INTERSECTION */}
                                    <div className="absolute inset-0 flex items-center justify-center" style={{
                                        filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.5)) drop-shadow(0 20px 40px rgba(98,173,54,0.3))",
                                        transform: "translateZ(50px)"
                                    }}>
                                        <Image
                                            src="/images/Gemini_Generated_Image_w54194w54194w541-removebg-preview.png"
                                            alt="Digital Product Vest"
                                            width={500}
                                            height={500}
                                            className="object-contain"
                                            style={{
                                                objectPosition: "center center",
                                                transform: "translateZ(20px)",
                                                filter: "brightness(1.05) contrast(1.05)"
                                            }}
                                            priority
                                        />
                                    </div>

                                    {/* ID Badge with 3D depth */}
                                    <motion.div
                                        className="absolute top-8 right-8 bg-white backdrop-blur-md px-5 py-3 rounded-full shadow-2xl z-30"
                                        style={{ transform: "translateZ(100px)" }}
                                        whileHover={{ scale: 1.1, translateZ: "120px" }}
                                        animate={{
                                            boxShadow: [
                                                "0 10px 30px rgba(0,0,0,0.3)",
                                                "0 15px 40px rgba(98,173,54,0.4)",
                                                "0 10px 30px rgba(0,0,0,0.3)"
                                            ]
                                        }}
                                        transition={{
                                            boxShadow: { duration: 3, repeat: Infinity }
                                        }}
                                    >
                                        <div className="flex items-center gap-2">
                                            <motion.div
                                                className="w-2.5 h-2.5 bg-[var(--primary-green)] rounded-full"
                                                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            />
                                            <span className="text-sm font-bold text-black">ID</span>
                                        </div>
                                    </motion.div>

                                    {/* Floating Particles around object for 3D depth */}
                                    {[...Array(12)].map((_, i) => {
                                        const angle = (i * 30) * (Math.PI / 180);
                                        const radius = 180 + Math.random() * 40;
                                        const x = Math.cos(angle) * radius;
                                        const y = Math.sin(angle) * radius;

                                        return (
                                            <motion.div
                                                key={i}
                                                className="absolute w-1.5 h-1.5 bg-[var(--primary-green)]/40 rounded-full"
                                                style={{
                                                    left: `calc(50% + ${x}px)`,
                                                    top: `calc(50% + ${y}px)`,
                                                    transform: `translateZ(${-50 + Math.random() * 100}px)`
                                                }}
                                                animate={{
                                                    scale: [0, 1, 0],
                                                    opacity: [0, 0.8, 0],
                                                }}
                                                transition={{
                                                    duration: 3 + Math.random() * 2,
                                                    repeat: Infinity,
                                                    delay: i * 0.2,
                                                }}
                                            />
                                        );
                                    })}
                                </div>

                                {/* 3D Ground Shadow - Simulates floating object */}
                                <motion.div
                                    className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[350px] h-[80px] bg-black/20 blur-3xl rounded-[100%] -z-10"
                                    animate={{
                                        scale: [1, 1.15, 1],
                                        opacity: [0.3, 0.5, 0.3]
                                    }}
                                    transition={{
                                        duration: 8,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    style={{ transform: "translateZ(-100px) rotateX(90deg)" }}
                                />
                            </motion.div>
                        </motion.div>

                        {/* 8 Floating Info Cards Around the Vest - Perfectly Positioned Around Center */}
                        {[
                            {
                                label: "Product Traceability",
                                icon: Globe,
                                desc: "End-to-end supply chain tracking",
                                angle: 0,
                                distance: 330,
                                color: "from-blue-500/20 to-cyan-500/20"
                            },
                            {
                                label: "Environmental Impacts",
                                icon: Leaf,
                                desc: "Carbon footprint & sustainability metrics",
                                angle: 45,
                                distance: 330,
                                color: "from-green-500/20 to-emerald-500/20"
                            },
                            {
                                label: "Certifications",
                                icon: FileText,
                                desc: "Compliance & quality standards",
                                angle: 90,
                                distance: 330,
                                color: "from-purple-500/20 to-pink-500/20"
                            },
                            {
                                label: "Material Composition",
                                icon: Package,
                                desc: "Organic cotton & recycled materials",
                                angle: 135,
                                distance: 330,
                                color: "from-orange-500/20 to-red-500/20"
                            },
                            {
                                label: "Resale + Reuse Value",
                                icon: DollarSign,
                                desc: "Circular economy enabled",
                                angle: 180,
                                distance: 330,
                                color: "from-yellow-500/20 to-orange-500/20"
                            },
                            {
                                label: "Product Authenticity",
                                icon: Shield,
                                desc: "Blockchain verified",
                                angle: 225,
                                distance: 330,
                                color: "from-indigo-500/20 to-purple-500/20"
                            },
                            {
                                label: "Social Standards",
                                icon: Users,
                                desc: "Fair labor & ethical sourcing",
                                angle: 270,
                                distance: 330,
                                color: "from-pink-500/20 to-rose-500/20"
                            },
                            {
                                label: "Repair & Recycle Info",
                                icon: Recycle,
                                desc: "Care instructions & recycling",
                                angle: 315,
                                distance: 330,
                                color: "from-teal-500/20 to-cyan-500/20"
                            },
                        ].map((card, i) => {
                            // Calculate position relative to absolute center
                            const x = Math.cos((card.angle * Math.PI) / 180) * card.distance;
                            const y = Math.sin((card.angle * Math.PI) / 180) * card.distance;

                            return (
                                <motion.div
                                    key={i}
                                    className="absolute top-1/2 left-1/2"
                                    style={{
                                        x: x - 120,
                                        y: y - 60,
                                        zIndex: 10
                                    }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                                >
                                    <motion.div
                                        className={`w-[240px] bg-gradient-to-br ${card.color} backdrop-blur-xl rounded-2xl p-5 border border-white/20 shadow-2xl`}
                                        whileHover={{
                                            scale: 1.08,
                                            borderColor: "rgba(98, 173, 54, 0.6)",
                                            boxShadow: "0 20px 60px rgba(98, 173, 54, 0.3)",
                                            zIndex: 50
                                        }}
                                        animate={{
                                            y: [0, -8, 0]
                                        }}
                                        transition={{
                                            y: {
                                                duration: 3 + (i * 0.2),
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }
                                        }}
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 bg-black/40 rounded-xl flex items-center justify-center">
                                                <card.icon className="w-5 h-5 text-[var(--primary-green)]" />
                                            </div>
                                            <h4 className="text-white font-bold text-sm leading-tight">{card.label}</h4>
                                        </div>
                                        <p className="text-white/70 text-xs leading-relaxed">{card.desc}</p>
                                    </motion.div>

                                    {/* Connection Line to Center - From card to vest center */}
                                    <svg
                                        className="absolute top-[60px] left-[120px] pointer-events-none overflow-visible"
                                        style={{
                                            zIndex: 5
                                        }}
                                    >
                                        <motion.line
                                            x1="0"
                                            y1="0"
                                            x2={-x}
                                            y2={-y}
                                            stroke="rgba(98, 173, 54, 0.25)"
                                            strokeWidth="2"
                                            strokeDasharray="6,6"
                                            initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{ pathLength: 1, opacity: 1 }}
                                            transition={{ delay: 1 + i * 0.1, duration: 1 }}
                                        />
                                    </svg>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
