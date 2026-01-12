import Image from 'next/image';

const FutureHero = () => {
    return (
        <section className="relative h-[60vh] w-full flex items-center justify-center text-center text-white mt-8">
            <div className="absolute inset-0 z-[-1]">
                <Image
                    src="/images/future-city.png"
                    alt="Sustainable Future City"
                    fill
                    style={{ objectFit: "cover" }}
                    quality={100}
                />
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            <div className="container mx-auto px-8 relative z-10 max-w-[900px]">
                <h2 className="text-[2.5rem] font-bold mb-6">
                    AEIFORO — Carrying Sustainability Into the Future
                </h2>
                <p className="text-[1.2rem] mb-10 leading-relaxed max-w-[700px] mx-auto">
                    Enabling impactful sustainability through data-driven insights, cutting-edge digital tools, and trusted advisory support.
                </p>
                <button className="bg-white text-[#333] px-8 py-3 text-base font-semibold rounded-full hover:bg-[#f0f0f0] hover:-translate-y-0.5 transition-all duration-200">
                    Let’s Build a Sustainable Future
                </button>
            </div>
        </section>
    );
};

export default FutureHero;
