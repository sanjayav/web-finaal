import Header from "@/components/header";
import Footer from "@/components/Footer";

export default function PlatformLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <section className="platform-layout">
            <Header />
            {children}
            <Footer />
        </section>
    );
}
