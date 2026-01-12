"use client";

import Header from "@/components/header";
import Footer from "@/components/Footer";
import dynamic from 'next/dynamic';
import { motion } from "framer-motion";

const InteractiveSteelDPP = dynamic(() => import("@/components/dpp/InteractiveSteelDPP"), {
    ssr: false,
    loading: () => <div className="h-[600px] w-full bg-[#0a0a0a] flex items-center justify-center text-gray-500">Loading experience...</div>
});

const SteelFeatures = dynamic(() => import("@/components/dpp/SteelFeatures"), {
    loading: () => <div className="h-[400px] w-full bg-[#0a0a0a]" />
});

export default function SteelDPPPage() {
    return (
        <main className="bg-[#0a0a0a] min-h-screen text-white">
            <Header />

            {/* Spacer for fixed header */}
            <div className="h-20" />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <InteractiveSteelDPP />
                <SteelFeatures />
            </motion.div>

            <Footer />
        </main>
    );
}
