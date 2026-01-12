import Image from 'next/image';

const industries = [
    { title: "Oil & Gas Industry", img: "/images/industry-oil.png", desc: "Navigate complexities with emission tracking and compliance." },
    { title: "Petroleum Industry", img: "/images/industry-oil.png", desc: "Drive towards low-carbon future with operational efficiency." }, // Re-using image
    { title: "Steel Industry", img: "/images/industry-steel.png", desc: "Transform steel production with Scope 3 emissions tracking." },
    { title: "Cement Industry", img: "/images/industry-cement.png", desc: "Revolutionize cement manufacturing with carbon capture." },
    { title: "Transport Sector", img: "/images/industry-transport.png", desc: "Accelerate decarbonization in logistics and mobility." },
    { title: "Financial Services", img: "/images/industry-renewable.png", desc: "Enable banks and investors with financed emissions tracking." }, // Using renewable/clean image
    { title: "Consumer Goods", img: "/images/product-esg-concept.png", desc: "Enhance supply chain transparency with Digital Product Passports." }, // Using ESG concept
    { title: "Energy & Utilities", img: "/images/industry-renewable.png", desc: "Support renewable energy transition and MRV compliance." },
    { title: "Textiles & Fashion", img: "/images/hero-bg.png", desc: "Empower brands with sustainable supplier selection.", style: { filter: 'grayscale(50%)' } }, // Using hero bg as fallback
    { title: "Mining & Extractives", img: "/images/industry-mining.png", desc: "Integrate carbon reduction strategies and ESG risk assessments." },
];

const Industries = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-8 max-w-[1200px]">
                <h2 className="text-center text-[3rem] text-[#002B49] mb-12 font-bold">Industries</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {industries.map((item, index) => (
                        <div key={index} className="bg-[#f4f6f8] rounded-lg overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                            <div className="relative h-[150px] w-full">
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    style={{ objectFit: 'cover', ...item.style }}
                                />
                            </div>
                            <div className="p-5 flex-1">
                                <h3 className="text-base font-bold text-[#002B49] mb-3">{item.title}</h3>
                                <p className="text-[0.85rem] text-[#555] leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Industries;
