import Image from 'next/image';

const GlobeSection = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-8 flex items-center gap-16 flex-col md:flex-row text-center md:text-left">
                <div className="flex-1 flex justify-center relative">
                    <Image
                        src="/images/green-globe.png"
                        alt="Green Globe Wireframe"
                        width={600}
                        height={600}
                        className="max-w-full h-auto animate-float"
                        style={{ objectFit: 'contain' }}
                    />
                </div>
                <div className="flex-1">
                    <h2 className="text-[3rem] font-extrabold leading-tight mb-8 text-black">
                        Powering a <span className="text-[#8CC63F]">Greener Future</span>, One Innovation at a Time.
                    </h2>
                    <p className="text-[1.1rem] text-[#666] leading-relaxed max-w-[500px] mx-auto md:mx-0">
                        We blend technology, strategy, and action to drive real change—helping organizations simplify sustainability and scale their impact.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default GlobeSection;
