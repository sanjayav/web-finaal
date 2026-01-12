import Header from "@/components/header";
import Hero from "@/components/Hero";
import GlobeSection from "@/components/GlobeSection";
import Products from "@/components/Products";
import FutureHero from "@/components/FutureHero";
import AdvisorySolutions from "@/components/AdvisorySolutions";
import Industries from "@/components/Industries";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main>
            <Header />
            <Hero />
            <GlobeSection />
            <Products />
            <FutureHero />
            <AdvisorySolutions />
            <Industries />
            <Footer />
        </main>
    );
}
