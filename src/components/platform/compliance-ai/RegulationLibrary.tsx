'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, BookOpen, Clock, Globe, ArrowUpRight } from 'lucide-react';

const regulations = [
    {
        title: "ESRS E1 Climate Change",
        jurisdiction: "EU",
        effective: "Jan 1, 2024",
        status: "Mandatory",
        summary: "Requires disclosure of Scope 1, 2, and 3 emissions, climate risks, and transition plans.",
        obligations: ["Emission Reporting", "Transition Plan", "Financial Effects"],
    },
    {
        title: "EU Battery Regulation",
        jurisdiction: "EU",
        effective: "Feb 18, 2024",
        status: "Mandatory",
        summary: "Covers the entire battery life cycle, from production to reuse and recycling.",
        obligations: ["Carbon Footprint Declaration", "Digital Battery Passport", "Recycling Efficiency"],
    },
    {
        title: "CBAM Regulation (EU) 2023/956",
        jurisdiction: "EU",
        effective: "Oct 1, 2023",
        status: "Transition Phase",
        summary: "Carbon adjustment mechanism for imports of steel, aluminium, cement, fertilizer, etc.",
        obligations: ["Quarterly Reporting", "Embedded Emissions Calc", "Verifier Accreditation"],
    },
];

const filters = {
    Jurisdiction: ["EU", "UK", "USA", "India", "Global"],
    Framework: ["ESRS", "IFRS", "GRI", "TCFD"],
    Industry: ["Steel", "Automotive", "Textile", "Batteries"],
    Status: ["Mandatory", "Voluntary", "Draft"],
};

export default function RegulationLibrary() {
    const [activeFilters, setActiveFilters] = useState<Record<string, string>>({ Jurisdiction: "EU" });

    return (
        <section className="py-24 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Global Regulation Library</h2>
                        <p className="text-gray-600 max-w-xl">
                            Always up-to-date. Browse thousands of legal texts, frameworks, and guidance documents indexed in real-time.
                        </p>
                    </div>
                    <button className="mt-4 md:mt-0 px-6 py-3 bg-white border border-gray-200 text-gray-900 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm">
                        View Full Library
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
                    {/* Filters Sidebar */}
                    <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-2 mb-6 text-sm font-semibold text-gray-900">
                                <Filter className="w-4 h-4" /> Filters
                            </div>

                            {Object.entries(filters).map(([category, options]) => (
                                <div key={category} className="mb-6 last:mb-0">
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">{category}</h4>
                                    <div className="space-y-2">
                                        {options.map((opt) => (
                                            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${activeFilters[category] === opt ? 'bg-blue-600 border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                                                    {activeFilters[category] === opt && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                                                </div>
                                                <span className={`text-sm ${activeFilters[category] === opt ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>{opt}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 space-y-6">
                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by keywords, obligations, or document ID..."
                                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>

                        {/* Results */}
                        <div className="space-y-4">
                            {regulations.map((reg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all cursor-pointer group"
                                >
                                    <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{reg.title}</h3>
                                                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${reg.status === 'Mandatory' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-yellow-50 text-yellow-700 border border-yellow-100'}`}>
                                                    {reg.status}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                                <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {reg.jurisdiction}</span>
                                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Effective: {reg.effective}</span>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <button className="text-sm font-medium text-gray-900 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                Open Reader <ArrowUpRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{reg.summary}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {reg.obligations.map((ob, i) => (
                                            <span key={i} className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded border border-gray-100">
                                                {ob}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
