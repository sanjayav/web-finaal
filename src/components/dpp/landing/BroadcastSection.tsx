"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CheckCircle, Package, Leaf, QrCode, Award, FileText, Database } from "lucide-react";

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

export default function BroadcastSection() {
    return (
        <>
            <section className="py-32 bg-black text-white overflow-hidden relative">
                {/* Background Gradients */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[var(--primary-green)]/5 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <motion.div variants={fadeUp} className="flex items-center gap-2 mb-6">
                                <span className="w-2 h-2 rounded-full bg-[var(--primary-green)]"></span>
                                <span className="text-[var(--primary-green)] font-mono text-sm tracking-widest uppercase">Compliance & Trust</span>
                            </motion.div>

                            <motion.h2 variants={fadeUp} className="text-5xl lg:text-6xl font-bold mb-8 leading-[1.1] tracking-tight">
                                Simplify Compliance. <br />
                                <span className="text-gray-500">Gain Global Trust.</span>
                            </motion.h2>

                            <motion.p variants={fadeUp} className="text-gray-400 text-xl mb-10 leading-relaxed max-w-xl">
                                Navigate ESPR regulations with confidence. Our combined Higgs verification and footprint offering empowers you to share validated carbon reliability and supply chain transparency—building undeniable trust with global brands.
                            </motion.p>

                            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-100 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                                    Contact Sales
                                </button>
                                <button className="px-8 py-4 rounded-full border border-gray-700 text-white font-semibold hover:border-gray-500 transition-colors flex items-center justify-center gap-2 group">
                                    View Demo Passport
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>

                            {/* Trust Indicators */}
                            <motion.div variants={fadeUp} className="mt-16 pt-8 border-t border-gray-800 flex gap-8">
                                <div>
                                    <div className="text-3xl font-bold text-white mb-1">100%</div>
                                    <div className="text-sm text-gray-500">ESPR Compliant</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-white mb-1">85%</div>
                                    <div className="text-sm text-gray-500">Faster Onboarding</div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Right Visuals - Premium Glass Passport Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            {/* Main Glass Card */}
                            <div className="relative z-20 bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800 shadow-2xl">

                                {/* Header */}
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Digital Product Passport</div>
                                        <div className="text-xl font-bold text-white">Classic Cotton Hoodie</div>
                                    </div>
                                    <div className="bg-[var(--primary-green)]/10 text-[var(--primary-green)] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-[var(--primary-green)]/20">
                                        <CheckCircle className="w-3 h-3" /> Verified
                                    </div>
                                </div>

                                {/* Hero Image Area */}
                                <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 mb-6 border border-gray-700 overflow-hidden group">
                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                    <Image
                                        src="/images/classic-hoodie.png"
                                        alt="Classic Cotton Hoodie"
                                        width={300}
                                        height={300}
                                        className="object-contain mx-auto relative z-10 transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* Floating ID Tag */}
                                    <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gray-600 flex items-center gap-2">
                                        <QrCode className="w-4 h-4 text-white" />
                                        <span className="text-xs font-mono text-gray-300">ID: 849-291-MX</span>
                                    </div>
                                </div>

                                {/* Metrics Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-colors">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">💧</div>
                                            <span className="text-xs text-gray-400">Water Usage</span>
                                        </div>
                                        <div className="text-lg font-bold text-white">750 <span className="text-xs font-normal text-gray-500">liters</span></div>
                                        <div className="w-full h-1 bg-gray-700 rounded-full mt-2 overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[40%]"></div>
                                        </div>
                                    </div>
                                    <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-colors">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-400">⚡</div>
                                            <span className="text-xs text-gray-400">Energy</span>
                                        </div>
                                        <div className="text-lg font-bold text-white">12.5 <span className="text-xs font-normal text-gray-500">kWh</span></div>
                                        <div className="w-full h-1 bg-gray-700 rounded-full mt-2 overflow-hidden">
                                            <div className="h-full bg-yellow-500 w-[65%]"></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer Traceability */}
                                <div className="border-t border-gray-800 pt-4 flex justify-between items-center">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="w-8 h-8 rounded-full bg-gray-700 border-2 border-gray-900 flex items-center justify-center text-xs">
                                                🏭
                                            </div>
                                        ))}
                                        <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-gray-900 flex items-center justify-center text-xs text-gray-400">
                                            +5
                                        </div>
                                    </div>
                                    <div className="text-xs text-[var(--primary-green)] flex items-center gap-1 cursor-pointer hover:underline">
                                        View Full Genealogy <ArrowRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Glows around Card */}
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[var(--primary-green)]/20 rounded-full blur-3xl -z-10" />
                            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -z-10" />

                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-32 bg-black text-white relative overflow-hidden" >
                {/* Background Gradients */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-[var(--primary-green)]/5 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        {/* Left Visual */}
                        <div className="relative h-[700px]">
                            {/* Coat Mockup */}
                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="absolute left-0 w-[350px] h-[550px] bg-gradient-to-br from-[#1F2937] to-[#111827] rounded-3xl shadow-2xl flex items-center justify-center border border-gray-800"
                            >
                                <div className="text-center">
                                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                                        <Package className="w-12 h-12 text-gray-400" />
                                    </div>
                                    <p className="text-sm text-gray-500 tracking-widest">SCAN PRODUCT</p>
                                </div>

                                {/* Floating Glow */}
                                <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-3xl -z-10" />
                            </motion.div>

                            {/* Phone Mockup */}
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="absolute right-0 top-20 w-[300px] h-[580px] bg-black rounded-[2.5rem] shadow-2xl border-[6px] border-gray-800 overflow-hidden"
                            >
                                <div className="bg-white text-black h-full p-6 flex flex-col relative">
                                    {/* Notch */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl" />

                                    <div className="flex justify-between items-center mb-8 mt-2">
                                        <span className="text-xs font-bold">9:41</span>
                                        <div className="w-4 h-4 rounded-full border border-gray-300" />
                                    </div>

                                    <div className="text-center mb-6 flex-1 flex flex-col justify-center relative z-10">
                                        <div className="mb-6">
                                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                                                <Leaf className="w-6 h-6" />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-2 leading-tight">Your Digital<br />Product Passport</h3>
                                        </div>
                                        <p className="text-xs text-gray-500 mb-8 leading-relaxed">Trace origins, verify authenticity,<br />and view environmental impact<br />metrics in real-time.</p>

                                        <button className="w-full py-4 bg-black text-white rounded-xl font-bold text-sm shadow-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                                            View Passport <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {/* Background decoration in phone */}
                                    <div className="absolute bottom-0 left-0 w-full h-32 bg-gray-50 rounded-t-[3rem] -z-0" />
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Content */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <motion.div variants={fadeUp} className="flex items-center gap-2 mb-6">
                                <span className="w-2 h-2 rounded-full bg-[var(--primary-green)]"></span>
                                <span className="text-[var(--primary-green)] font-mono text-sm tracking-widest uppercase">Broadcast</span>
                            </motion.div>

                            <motion.h2 variants={fadeUp} className="text-5xl font-bold mb-12 leading-[1.1]">
                                Share required data with consumers and value chain partners
                            </motion.h2>

                            <div className="space-y-8">
                                {[
                                    "Share trusted product data with consumers through engaging on-product experiences",
                                    "Automate product data exchange with pre-built connections to value chain partners",
                                    "Deploy dynamic digital product experiences at scale with built-in CX Studio"
                                ].map((text, i) => (
                                    <motion.div key={i} variants={fadeUp} className="flex gap-6 group">
                                        <div className="w-12 h-12 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center flex-shrink-0 group-hover:border-[var(--primary-green)] transition-colors">
                                            <CheckCircle className="w-5 h-5 text-[var(--primary-green)]" />
                                        </div>
                                        <p className="text-xl text-gray-400 group-hover:text-gray-300 transition-colors">{text}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Trust Cards Section - Premium Dark */}
            <section className="py-32 bg-[#020617] relative overflow-hidden">
                {/* Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

                <div className="container mx-auto px-8 relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-white leading-tight max-w-5xl mx-auto">
                        Bring confidence to your enterprise with a technology partner at the forefront of <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">sustainability & compliance</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                        {[
                            {
                                icon: Award,
                                title: "Powering Digital Product Passports for global retail brands in alignment with known data requirements",
                                gradient: "from-emerald-900/50 to-teal-900/50",
                                border: "border-emerald-500/20",
                                iconColor: "text-emerald-400"
                            },
                            {
                                icon: FileText,
                                title: "Expert Stakeholder to CIRPASS – the EU consortium laying the groundwork for DPPs",
                                gradient: "from-slate-800/50 to-emerald-900/50",
                                border: "border-teal-500/20",
                                iconColor: "text-teal-400"
                            },
                            {
                                icon: Database,
                                title: "Granular and flexible product data management platform with robust tools to meet all DPP requirements",
                                gradient: "from-slate-900/50 to-slate-800/50",
                                border: "border-emerald-500/20",
                                iconColor: "text-emerald-400"
                            }
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.15 }}
                                className={`relative group overflow-hidden rounded-3xl p-1 bg-gradient-to-br ${card.border} hover:border-emerald-500/40 transition-colors duration-500`}
                            >
                                <div className={`h-full bg-slate-950/80 backdrop-blur-xl rounded-[22px] p-10 flex flex-col gap-6 relative z-10 hover:bg-slate-900/80 transition-colors duration-500`}>
                                    {/* Inner Gradient */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />

                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/10 group-hover:scale-110 transition-transform duration-500">
                                        <card.icon className={`w-8 h-8 ${card.iconColor}`} />
                                    </div>
                                    <p className="text-lg leading-relaxed text-slate-300 font-medium relative z-10">{card.title}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 bg-black text-white relative overflow-hidden" >
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent"></div>
                {/* Glow Effect */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="container mx-auto px-8 text-center relative z-10"
                >
                    <h2 className="text-6xl md:text-7xl font-bold mb-8 tracking-tight">Ready to get started?</h2>
                    <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        Join leading brands building the future of product transparency with <span className="text-emerald-400 font-semibold">Aeiforo</span>.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-6 bg-emerald-600 text-white rounded-full font-bold text-lg shadow-[0_0_30px_rgba(5,150,105,0.4)] hover:shadow-[0_0_60px_rgba(5,150,105,0.6)] hover:bg-emerald-500 transition-all border border-emerald-400/20"
                    >
                        Request a Demo
                    </motion.button>
                </motion.div>
            </section>
        </>
    );
}
