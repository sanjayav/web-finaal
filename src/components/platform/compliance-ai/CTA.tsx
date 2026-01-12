'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
    return (
        <section className="py-24 bg-black text-white px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                    See it answer like an auditor is watching.
                </h2>
                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                    Join 500+ enterprises managing compliance confidence with AI. Start your free sandbox trial today.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-4 bg-white text-black rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                        Book a Demo
                        <ArrowRight className="w-5 h-5" />
                    </button>
                    <button className="px-8 py-4 bg-transparent border border-gray-700 text-white rounded-xl font-bold hover:bg-white/10 transition-all">
                        Try Sandbox
                    </button>
                </div>

                <p className="mt-8 text-sm text-gray-500">
                    No credit card required. SOC 2 Type II compliant.
                </p>
            </div>
        </section>
    );
}
