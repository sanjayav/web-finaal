'use client';

import React from 'react';
import { ShieldCheck, Lock, Server, Key } from 'lucide-react';

const integrations = [
    "SAP", "Oracle", "Microsoft Dynamics", "Salesforce", "ServiceNow", "Workday"
];

const securityFeatures = [
    { icon: ShieldCheck, title: "SOC 2 Type II", desc: "Certified" },
    { icon: Lock, title: "GDPR & CCPA", desc: "Compliant" },
    { icon: Server, title: "Data Residency", desc: "EU/US/Asia" },
    { icon: Key, title: "SSO & MFA", desc: "Enterprise Ready" },
];

export default function Integrations() {
    return (
        <section className="py-24 bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Integrations */}
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">
                            Works with your existing stack.
                        </h2>
                        <p className="text-lg text-gray-600 mb-10">
                            Connect Compliance AI to your ERP, PLM, and supply chain tools. Ingest data automatically and push compliance status back to where your team works.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {integrations.map((name, i) => (
                                <div key={i} className="flex items-center justify-center p-4 bg-white rounded-lg border border-gray-200 shadow-sm font-semibold text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors">
                                    {name}
                                </div>
                            ))}
                        </div>

                        <a href="#" className="inline-block mt-8 text-blue-600 font-semibold hover:underline">
                            View all 50+ integrations &rarr;
                        </a>
                    </div>

                    {/* Security */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise-grade security.</h3>
                        <p className="text-gray-600 mb-8">
                            Your data never trains public models. We adhere to the strictest security standards.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {securityFeatures.map((feat, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                                        <feat.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{feat.title}</h4>
                                        <p className="text-sm text-gray-500">{feat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
