"use client";

import Header from "@/components/header";
import Footer from "@/components/Footer";
import dynamic from 'next/dynamic';
import { motion } from "framer-motion";

import AluminiumFeatures from "@/components/dpp/AluminiumFeatures";

const InteractiveAluminiumDPP = dynamic(() => import("@/components/dpp/InteractiveAluminiumDPP"), {
    loading: () => <div className="h-[600px] w-full bg-[#1a1a1a] animate-pulse" />
});

export default function AluminiumDPPPage() {
    return (
        <main className="bg-[#1a1a1a] min-h-screen text-white">
            <Header />

            {/* Spacer for fixed header */}
            <div className="h-20" />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <InteractiveAluminiumDPP />
                <AluminiumFeatures />
            </motion.div>

            <Footer />
        </main>
    );
}
