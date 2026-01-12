"use client";

import Header from "@/components/header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/platform/HeroSection";
import PhilosophySection from "@/components/platform/PhilosophySection";
import FlowSection from "@/components/platform/FlowSection";
import ModulesGrid from "@/components/platform/ModulesGrid";
import TrustLayer from "@/components/platform/TrustLayer";
import RoleBasedSection from "@/components/platform/RoleBasedSection";
import EnterpriseExample from "@/components/platform/EnterpriseExample";
import ClosingSection from "@/components/platform/ClosingSection";

// Blockchain Reporting Page
export default function BlockchainReportingPage() {
    return (
        <main className="bg-[#0f1715] text-slate-200 min-h-screen font-sans selection:bg-emerald-500/30">
            <Header />

            {/* Main Content Components */}
            <HeroSection />
            <PhilosophySection />
            <FlowSection />
            <TrustLayer />
            <ModulesGrid />
            <RoleBasedSection />
            <EnterpriseExample />
            <ClosingSection />

            <Footer />
        </main>
    );
}
