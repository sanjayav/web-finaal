"use client";

import { motion } from "framer-motion";
import { CheckCircle, Zap, TrendingUp, Package, Factory, Settings, Smartphone, Warehouse, DollarSign, Recycle } from "lucide-react";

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

export default function FeaturesSection() {
    return (
        <>
            <section className="py-32 bg-white relative overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 opacity-5">
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-64 h-64 bg-[var(--primary-green)] rounded-full blur-3xl"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.3, 0.6, 0.3],
                                x: [0, Math.random() * 100 - 50, 0],
                                y: [0, Math.random() * 100 - 50, 0],
                            }}
                            transition={{
                                duration: 10 + i * 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>

                <div className="container mx-auto px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        {/* Left Text */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <motion.h2 variants={fadeUp} className="text-5xl font-bold mb-12">
                                What are Digital Product Passports?
                            </motion.h2>

                            <div className="space-y-8">
                                {[
                                    { title: "Traceable", desc: "Product data is linked to physical product for end-to-end traceability", icon: CheckCircle },
                                    { title: "Intelligent", desc: "Products can be scanned by consumers to access rich information and services", icon: Zap },
                                    { title: "Valuable", desc: "Products data can be shared with value chain partners to scale circular services", icon: TrendingUp }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        variants={fadeUp}
                                        className="group flex gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer"
                                        whileHover={{ x: 10, scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <motion.div
                                            className="w-12 h-12 flex-shrink-0 bg-gradient-to-br from-[var(--primary-green)] to-[var(--secondary-lime-green)] rounded-xl flex items-center justify-center"
                                            animate={{
                                                boxShadow: [
                                                    "0 0 0 0 rgba(98, 173, 54, 0)",
                                                    "0 0 0 10px rgba(98, 173, 54, 0)",
                                                ]
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.3
                                            }}
                                        >
                                            <item.icon className="w-6 h-6 text-white" />
                                        </motion.div>
                                        <div className="flex-1">
                                            <h4 className="text-xl font-bold mb-2 group-hover:text-[var(--primary-green)] transition-colors">{item.title}</h4>
                                            <p className="text-gray-600">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Visual - 3D Product Ecosystem */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative h-[700px] flex items-center justify-center"
                            style={{ perspective: "2000px" }}
                        >
                            {/* Central DPP Hub */}
                            <motion.div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                                initial={{ scale: 0, rotateY: -180 }}
                                whileInView={{ scale: 1, rotateY: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.3 }}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                {/* Glowing Rings Around Hub */}
                                {[...Array(3)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--primary-green)]/30"
                                        style={{
                                            width: `${200 + i * 40}px`,
                                            height: `${200 + i * 40}px`,
                                        }}
                                        animate={{
                                            scale: [1, 1.1, 1],
                                            opacity: [0.3, 0.6, 0.3],
                                            rotateZ: [0, 360],
                                        }}
                                        transition={{
                                            duration: 8 + i * 2,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                    />
                                ))}

                                {/* Central Hub Card */}
                                <motion.div
                                    className="relative w-48 h-48 bg-gradient-to-br from-[#1e3a5f] to-[#2d4a7c] rounded-3xl shadow-2xl overflow-hidden"
                                    whileHover={{ scale: 1.1, rotateY: 15, z: 100 }}
                                    animate={{
                                        boxShadow: [
                                            "0 20px 60px rgba(98, 173, 54, 0.3)",
                                            "0 30px 80px rgba(98, 173, 54, 0.5)",
                                            "0 20px 60px rgba(98, 173, 54, 0.3)"
                                        ]
                                    }}
                                    transition={{
                                        boxShadow: { duration: 3, repeat: Infinity }
                                    }}
                                    style={{ transform: "translateZ(50px)" }}
                                >
                                    {/* Glowing Background */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-green)]/20 to-blue-500/20 blur-xl" />

                                    <div className="relative z-10 flex flex-col items-center justify-center h-full p-6">
                                        <motion.div
                                            className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg"
                                            animate={{
                                                rotateY: [0, 360],
                                                scale: [1, 1.1, 1]
                                            }}
                                            transition={{
                                                rotateY: { duration: 4, repeat: Infinity, ease: "linear" },
                                                scale: { duration: 2, repeat: Infinity }
                                            }}
                                        >
                                            <Package className="w-8 h-8 text-[var(--primary-green)]" />
                                        </motion.div>
                                        <div className="text-center">
                                            <div className="text-[var(--primary-green)] text-xs font-bold mb-1 tracking-wider">DIGITAL PASSPORT</div>
                                            <div className="text-white text-sm font-bold">Product Ecosystem</div>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Satellite Nodes - 6 stakeholders around the hub */}
                            {[
                                {
                                    label: "PRODUCTION",
                                    subtitle: "Manufacturer & Supplier",
                                    icon: Factory,
                                    color: "from-blue-500 to-blue-600",
                                    iconBg: "bg-blue-500",
                                    angle: 0
                                },
                                {
                                    label: "STORE OPERATIONS",
                                    subtitle: "Brand System (PLM, ERP)",
                                    icon: Settings,
                                    color: "from-purple-500 to-purple-600",
                                    iconBg: "bg-purple-500",
                                    angle: 60
                                },
                                {
                                    label: "CUSTOMER USE",
                                    subtitle: "Consumer Apps",
                                    icon: Smartphone,
                                    color: "from-green-500 to-green-600",
                                    iconBg: "bg-green-500",
                                    angle: 120
                                },
                                {
                                    label: "WAREHOUSE",
                                    subtitle: "WMS Systems",
                                    icon: Warehouse,
                                    color: "from-orange-500 to-orange-600",
                                    iconBg: "bg-orange-500",
                                    angle: 180
                                },
                                {
                                    label: "SALE",
                                    subtitle: "Retail System (POS, CRM)",
                                    icon: DollarSign,
                                    color: "from-red-500 to-red-600",
                                    iconBg: "bg-red-500",
                                    angle: 240
                                },
                                {
                                    label: "AFTERSALE",
                                    subtitle: "Resale & Recycle Systems",
                                    icon: Recycle,
                                    color: "from-teal-500 to-teal-600",
                                    iconBg: "bg-teal-500",
                                    angle: 300
                                },
                            ].map((node, i) => {
                                const radius = 280;
                                const x = Math.cos((node.angle * Math.PI) / 180) * radius;
                                const y = Math.sin((node.angle * Math.PI) / 180) * radius;

                                return (
                                    <div key={i}>
                                        {/* Connection Line to Center */}
                                        <motion.div
                                            className="absolute top-1/2 left-1/2 origin-left"
                                            style={{
                                                width: `${radius}px`,
                                                height: "2px",
                                                transform: `rotate(${node.angle}deg)`,
                                                transformOrigin: "0 0"
                                            }}
                                            initial={{ scaleX: 0, opacity: 0 }}
                                            whileInView={{ scaleX: 1, opacity: 0.3 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                        >
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-[var(--primary-green)] to-transparent"
                                                animate={{
                                                    opacity: [0.2, 0.6, 0.2]
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                    delay: i * 0.3
                                                }}
                                            />

                                            {/* Animated Data Particles */}
                                            <motion.div
                                                className="absolute top-0 left-0 w-2 h-2 bg-[var(--primary-green)] rounded-full"
                                                animate={{
                                                    x: [0, radius],
                                                    opacity: [0, 1, 0]
                                                }}
                                                transition={{
                                                    duration: 3,
                                                    repeat: Infinity,
                                                    delay: i * 0.5,
                                                    ease: "easeInOut"
                                                }}
                                            />
                                        </motion.div>

                                        {/* Satellite Node Card */}
                                        <motion.div
                                            className="absolute"
                                            style={{
                                                left: `calc(50% + ${x}px)`,
                                                top: `calc(50% + ${y}px)`,
                                                transform: "translate(-50%, -50%)",
                                                transformStyle: "preserve-3d",
                                                zIndex: 20
                                            }}
                                            initial={{ opacity: 0, scale: 0, rotateY: -90 }}
                                            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                                            whileHover={{
                                                scale: 1.15,
                                                boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
                                                rotateY: 10
                                            }}
                                        >
                                            <motion.div
                                                className={`w-40 h-36 bg-gradient-to-br ${node.color} rounded-2xl p-4 shadow-xl relative overflow-hidden cursor-pointer`}
                                                animate={{
                                                    y: [0, -8, 0]
                                                }}
                                                transition={{
                                                    duration: 3 + i * 0.3,
                                                    repeat: Infinity,
                                                    ease: "easeInOut"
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
                                                        delay: i * 0.5
                                                    }}
                                                />

                                                {/* Glow Dot */}
                                                <motion.div
                                                    className="absolute top-3 right-3 w-2 h-2 bg-white rounded-full"
                                                    animate={{
                                                        scale: [1, 1.5, 1],
                                                        opacity: [0.5, 1, 0.5]
                                                    }}
                                                    transition={{
                                                        duration: 2,
                                                        repeat: Infinity,
                                                        delay: i * 0.2
                                                    }}
                                                />

                                                <div className="relative z-10">
                                                    {/* Icon */}
                                                    <motion.div
                                                        className={`w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3 shadow-lg`}
                                                        whileHover={{ rotate: 360, scale: 1.2 }}
                                                        transition={{ duration: 0.6 }}
                                                    >
                                                        <node.icon className="w-6 h-6 text-white" />
                                                    </motion.div>

                                                    {/* Text */}
                                                    <div className="text-white">
                                                        <div className="text-xs font-bold mb-1">{node.label}</div>
                                                        <div className="text-[10px] opacity-90 leading-tight">{node.subtitle}</div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </motion.div>
                                    </div>
                                );
                            })}

                            {/* Floating Particles for Depth */}
                            {[...Array(20)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute w-1 h-1 bg-[var(--primary-green)]/40 rounded-full"
                                    style={{
                                        left: `${Math.random() * 100}%`,
                                        top: `${Math.random() * 100}%`,
                                    }}
                                    animate={{
                                        y: [0, -30, 0],
                                        opacity: [0, 0.6, 0],
                                        scale: [0, 1.5, 0]
                                    }}
                                    transition={{
                                        duration: 3 + Math.random() * 2,
                                        repeat: Infinity,
                                        delay: Math.random() * 3,
                                    }}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-32 bg-white" >
                <div className="container mx-auto px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        {/* Left Text */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <motion.h2 variants={fadeUp} className="text-5xl font-bold mb-12">
                                Requirements of the EU Digital Product Passport legislation
                            </motion.h2>

                            <div className="space-y-8">
                                {[
                                    "A data carrier, connected to a unique product identifier, shall be physically present on or with a product.",
                                    "All information included in the DPP shall be based on open standards, developed with an interoperable format and shall be machine-readable, structured and searchable.",
                                    "The information included in the DPP shall refer to the product model, batch or item."
                                ].map((text, i) => (
                                    <motion.div key={i} variants={fadeUp} className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center flex-shrink-0 mt-1">
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        <p className="text-lg text-gray-700 leading-relaxed">{text}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right - Fabric Label */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-12 flex items-center justify-center">
                                <div className="bg-white rounded-lg shadow-2xl p-12 w-full max-w-md transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                    <div className="text-center">
                                        <div className="text-xs text-gray-400 mb-2 tracking-[0.3em]">100% ORGANIC COTTON</div>
                                        <h3 className="text-3xl font-serif font-bold mb-8">SUSTAINABLE<br />COLLECTION</h3>

                                        <div className="border-t-2 border-dashed border-gray-300 my-8"></div>

                                        {/* QR Code */}
                                        <div className="bg-black p-4 rounded-xl inline-block mb-6">
                                            <div className="bg-white p-3">
                                                <div className="w-40 h-40 bg-gray-900 grid grid-cols-8 gap-1 p-2">
                                                    {[...Array(64)].map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className={`${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'}`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-sm font-mono text-gray-600 mb-2">SCAN FOR PASSPORT</div>
                                        <div className="text-xs text-gray-400">ID: 8473-2938-4829</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
