'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, Upload, FileText, Share2, Download, ChevronRight, User } from 'lucide-react';

const scenarios = [
    {
        id: 'auditor',
        label: 'Auditor Question',
        title: 'Resolve "Missing Scope 3 Data" Audit Finding',
        steps: [
            { text: "Identify missing supplier data points for Category 1", role: "Procurement" },
            { text: "Request emission factors from Tier 1 suppliers", role: "Supply Chain" },
            { text: "Calculate gap using industry averages (proxy)", role: "Sustainability" },
            { text: "Upload verified calculation sheet", role: "Compliance" },
        ],
        evidence: ["Supplier Invoices", "Emission Factor DB", "Gap Analysis Report"],
    },
    {
        id: 'customer',
        label: 'Customer Questionnaire',
        title: 'Respond to "EcoVadis" Assessment Request',
        steps: [
            { text: "Map EcoVadis criteria to existing internal policies", role: "Compliance" },
            { text: "Gather evidence for 'Labor & Human Rights' section", role: "HR" },
            { text: "Review 'Sustainable Procurement' scores", role: "Procurement" },
            { text: "Draft executive summary for cover letter", role: "ESG Lead" },
        ],
        evidence: ["Code of Conduct", "ISO 14001 Cert", "Audit Report 2024"],
    },
    {
        id: 'regulator',
        label: 'Regulator Request (CBAM)',
        title: 'Submit Quarterly CBAM Report',
        steps: [
            { text: "Aggregate import data for the quarter", role: "Logistics" },
            { text: "Determine embedded emissions per CN code", role: "Sustainability" },
            { text: "Verify carbon price paid in origin country", role: "Finance" },
            { text: "Generate XML file for Transitional Registry", role: "Compliance" },
        ],
        evidence: ["Customs Declarations", "Mill Certificates", "Carbon Tax Receipts"],
    },
];

export default function Playbooks() {
    const [activeTab, setActiveTab] = useState(scenarios[0]);

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                        Don't just answer. Act.
                    </h2>
                    <p className="text-lg text-gray-600">
                        Generate audit-ready playbooks for any scenario. Assign tasks, collect evidence, and track progress.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-0 lg:gap-12 items-start">
                    {/* Tabs */}
                    <div className="w-full lg:w-1/3 flex flex-col gap-2">
                        {scenarios.map((scenario) => (
                            <button
                                key={scenario.id}
                                onClick={() => setActiveTab(scenario)}
                                className={`flex items-center justify-between p-4 rounded-xl text-left transition-all duration-200 ${activeTab.id === scenario.id
                                        ? 'bg-black text-white shadow-lg'
                                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-transparent hover:border-gray-200'
                                    }`}
                            >
                                <span className="font-semibold">{scenario.label}</span>
                                {activeTab.id === scenario.id && <ChevronRight className="w-5 h-5" />}
                            </button>
                        ))}
                    </div>

                    {/* Content Panel */}
                    <div className="w-full lg:w-2/3 mt-8 lg:mt-0">
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden min-h-[500px] flex flex-col">
                            <div className="p-8 border-b border-gray-100 bg-gray-50/30">
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                                    <div className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
                                        Generated Playbook
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Download className="w-5 h-5" /></button>
                                        <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Share2 className="w-5 h-5" /></button>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">{activeTab.title}</h3>
                            </div>

                            <div className="p-8 flex-1 grid md:grid-cols-2 gap-8">
                                {/* Steps */}
                                <div>
                                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <CheckSquare className="w-4 h-4" /> Action Checklist
                                    </h4>
                                    <div className="space-y-4">
                                        {activeTab.steps.map((step, i) => (
                                            <motion.div
                                                key={activeTab.id + i}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-colors group cursor-pointer"
                                            >
                                                <div className="w-5 h-5 rounded border-2 border-gray-300 group-hover:border-blue-500 mt-0.5" />
                                                <div>
                                                    <p className="text-sm text-gray-900 font-medium mb-1">{step.text}</p>
                                                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                                        <User className="w-3 h-3" /> {step.role}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Evidence */}
                                <div>
                                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Upload className="w-4 h-4" /> Required Evidence
                                    </h4>
                                    <div className="space-y-3">
                                        {activeTab.evidence.map((doc, i) => (
                                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 border-dashed">
                                                <div className="flex items-center gap-3">
                                                    <FileText className="w-5 h-5 text-gray-400" />
                                                    <span className="text-sm text-gray-700 font-medium">{doc}</span>
                                                </div>
                                                <button className="text-xs text-blue-600 font-semibold hover:underline">Upload</button>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-xs font-bold text-blue-800 uppercase">Estimated Time</span>
                                            <span className="text-sm font-bold text-blue-900">2-3 Days</span>
                                        </div>
                                        <div className="w-full bg-blue-200 rounded-full h-1.5">
                                            <div className="bg-blue-600 h-1.5 rounded-full w-[15%]" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
