import Image from 'next/image';

const Products = () => {
    const platforms = [
        {
            name: 'Chain of Custody',
            image: '/images/product-mobile-app.png'
        },
        {
            name: 'Blockchain Reporting',
            image: '/images/product-dashboard.png'
        },
        {
            name: 'Compliance AI',
            image: '/images/product-esg-concept.png'
        },
        {
            name: 'Sustainability Intelligence',
            image: '/images/product-dashboard.png'
        }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-8 max-w-[1200px]">
                <h2 className="text-center text-[3rem] text-[#002B49] mb-12 font-bold">Our Platforms</h2>

                <div className="flex justify-center gap-8 flex-wrap">
                    {platforms.map((platform, index) => (
                        <div 
                            key={index}
                            className="w-[350px] h-[350px] rounded-[20px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] relative hover:-translate-y-2.5 transition-transform duration-300 group"
                        >
                            <div className="w-full h-full relative">
                                <Image
                                    src={platform.image}
                                    alt={platform.name}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                {/* Overlay with platform name */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/90 via-[#002B49]/50 to-transparent flex flex-col justify-end p-6">
                                    <h3 className="text-white text-2xl font-bold">{platform.name}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
