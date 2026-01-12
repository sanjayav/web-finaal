'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, MessageSquare, BookOpen, AlertTriangle, FileText, Shield } from 'lucide-react';

const capabilities = [
    {
        icon: Search,
        title: "Regulation Search",
        value: "Find answers in seconds, not days.",
        features: ["Semantic & keyword search", "Global jurisdiction coverage", "Real-time updates"],
    },
    {
        icon: MessageSquare,
        title: "Chat with Citations",
        value: "Answers you can trust and verify.",
        features: ["Source-locked hallucinations", "Click-to-verify citations", "Version history tracking"],
    },
    {
        icon: BookOpen,
        title: "Automated Playbooks",
        value: "Turn regulations into to-do lists.",
        features: ["Step-by-step workflows", "Role-based assignments", "Progress tracking"],
    },
    {
        icon: AlertTriangle,
        title: "Gap Analysis",
        value: "Know where you stand instantly.",
        features: ["Automatic risk detection", "Missing data alerts", "Impact assessments"],
    },
    {
        icon: FileText,
        title: "Evidence Vault",
        value: "Centralize your proof of compliance.",
        features: ["Secure document storage", "Metadata extraction", "Audit-ready export"],
    },
    {
        icon: Shield,
        title: "Multi-tenant Governance",
        value: "Control who sees what.",
        features: ["RBAC & SSO", "Approval workflows", "Immutable audit logs"],
    },
];

export default function Capabilities() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                        Everything you need to be audit-ready.
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl">
                        A complete suite of tools to manage the entire compliance lifecycle.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {capabilities.map((cap, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group p-8 bg-white border border-gray-100 rounded-2xl hover:border-blue-100 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                <cap.icon className="w-5 h-5 text-gray-700 group-hover:text-white" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">{cap.title}</h3>
                            <p className="text-blue-600 font-medium text-sm mb-4">{cap.value}</p>

                            <ul className="space-y-2 mb-6">
                                {cap.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-sm text-gray-500">
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2 group-hover:bg-blue-400" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className="text-sm font-semibold text-gray-900 flex items-center gap-1 group-hover:gap-2 transition-all">
                                View example <span aria-hidden="true">&rarr;</span>
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
