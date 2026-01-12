'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const steps = [
    {
        image: "/platform/compliance-ai/icon-ingest.png",
        title: "Ingest & version regulations",
        description: "Connect to global regulatory feeds. We automatically index and version every update.",
        input: "Raw Legal Text",
        output: "Structured Data",
    },
    {
        image: "/platform/compliance-ai/icon-chat.png",
        title: "Ask in natural language",
        description: "Chat with your compliance copilot. It understands context, jurisdiction, and your specific products.",
        input: "User Question",
        output: "Cited Answer",
    },
    {
        image: "/platform/compliance-ai/icon-audit.png",
        title: "Get audit-ready outputs",
        description: "Receive step-by-step playbooks, evidence checklists, and draft responses for stakeholders.",
        input: "Action Plan",
        output: "Compliance",
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                        From raw regulation to ready-to-send.
                    </h2>
                    <p className="text-lg text-gray-600">
                        Three simple steps to automate your compliance workflow.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                        >
                            <div className="w-20 h-20 mb-6 relative">
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: index * 1.5
                                    }}
                                    className="relative w-full h-full"
                                >
                                    <Image
                                        src={step.image}
                                        alt={step.title}
                                        fill
                                        className="object-contain drop-shadow-xl"
                                    />
                                </motion.div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                {step.description}
                            </p>

                            {/* Expandable Micro-diagram */}
                            <div className="mt-auto pt-6 border-t border-gray-100 opacity-60 group-hover:opacity-100 transition-opacity">
                                <div className="flex items-center justify-between text-xs font-medium text-gray-500 bg-gray-50 p-3 rounded-lg">
                                    <span>{step.input}</span>
                                    <ArrowRight className="w-3 h-3 text-blue-500" />
                                    <span className="text-gray-900">{step.output}</span>
                                </div>
                            </div>

                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/10 rounded-2xl transition-colors pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

