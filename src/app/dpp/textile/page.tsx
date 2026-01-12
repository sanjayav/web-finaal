"use client";

import Header from "@/components/header";
import Footer from "@/components/Footer";
import dynamic from 'next/dynamic';
import { motion } from "framer-motion";

import TextileFeatures from "@/components/dpp/TextileFeatures";

const InteractiveDPP = dynamic(() => import("@/components/dpp/InteractiveDPP"), {
    loading: () => <div className="h-[600px] w-full bg-[#05110e] animate-pulse" />
});

export default function TextileDPPPage() {
    return (
        <main className="bg-black min-h-screen text-white">
            <Header />

            {/* Spacer for fixed header */}
            <div className="h-20" />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <InteractiveDPP />
            </motion.div>

            <TextileFeatures />

            <Footer />
        </main>
    );
}
