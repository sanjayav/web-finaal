'use client';

import React from 'react';
import { Leaf, Scale, Truck } from 'lucide-react';

const useCases = [
    {
        icon: Leaf,
        role: "Sustainability Lead",
        quote: "I need to track real-time emissions against CSRD targets without spreadsheets.",
        benefit: "Automated data collection and gap analysis across 12+ ESG frameworks.",
    },
    {
        icon: Scale,
        role: "Compliance Officer",
        quote: "I need to ensure our new product line meets EU & US regulations before launch.",
        benefit: "Instant regulatory screening and go-to-market checklists per jurisdiction.",
    },
    {
        icon: Truck,
        role: "Procurement Manager",
        quote: "I need to onboard 500 suppliers and verify their green claims.",
        benefit: "AI-driven supplier questionnaires and evidence verification at scale.",
    },
];

export default function UseCases() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
                    Built for every stakeholder.
                </h2>

                <div className="grid md:grid-cols-3 gap-10">
                    {useCases.map((uc, i) => (
                        <div key={i} className="flex flex-col items-center text-center p-6">
                            <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3 hover:rotate-6 transition-transform">
                                <uc.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{uc.role}</h3>
                            <p className="italic text-gray-500 mb-4">"{uc.quote}"</p>
                            <div className="w-12 h-1 bg-blue-500 rounded-full mb-4" />
                            <p className="text-gray-900 font-medium">
                                {uc.benefit}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
