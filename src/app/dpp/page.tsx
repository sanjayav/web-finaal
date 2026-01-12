"use client";

import Header from "@/components/header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/dpp/landing/HeroSection";
import dynamic from 'next/dynamic';

const InfinitePartners = dynamic(() => import("@/components/dpp/landing/InfinitePartners"), {
  loading: () => <div className="h-32 w-full bg-white" />
});

const FeaturesSection = dynamic(() => import("@/components/dpp/landing/FeaturesSection"), {
  loading: () => <div className="h-[600px] w-full bg-white animate-pulse" />
});

const IntelligenceSection = dynamic(() => import("@/components/dpp/landing/IntelligenceSection"), {
  loading: () => <div className="h-[600px] w-full bg-white animate-pulse" />
});

const BroadcastSection = dynamic(() => import("@/components/dpp/landing/BroadcastSection"), {
  loading: () => <div className="h-[600px] w-full bg-black animate-pulse" />
});

export default function DPPPage() {
  return (
    <main className="bg-white text-black overflow-hidden">
      <Header />
      <HeroSection />
      <InfinitePartners />
      <FeaturesSection />
      <IntelligenceSection />
      <BroadcastSection />
      <Footer />
    </main>
  );
}
