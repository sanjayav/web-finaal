import {
    BarChart2,
    CloudLightning,
    Settings,
    ClipboardCheck,
    Globe2,
    Recycle,
    TrendingUp,
    GraduationCap
} from 'lucide-react';

const solutions = [
    {
        icon: <BarChart2 size={40} strokeWidth={1.5} />,
        title: "Emissions & Decarbonization Strategy",
        desc: "Measure emissions, set science-based targets, and develop actionable net-zero transition plans to accelerate decarbonization."
    },
    {
        icon: <CloudLightning size={40} strokeWidth={1.5} />,
        title: "Energy Transition Advisory",
        desc: "Plan and implement low-carbon energy systems with renewables and energy efficiency strategies."
    },
    {
        icon: <Settings size={40} strokeWidth={1.5} />,
        title: "Low-Carbon Technology Advisory",
        desc: "Evaluate and adopt breakthrough technologies like CCUS, electrification, and green hydrogen."
    },
    {
        icon: <ClipboardCheck size={40} strokeWidth={1.5} />,
        title: "ESG Risk Assessment & Strategy Development",
        desc: "Get your ESG KPIs evaluated to identify key risks and opportunities, enabling data-driven strategies."
    },
    {
        icon: <Globe2 size={40} strokeWidth={1.5} />,
        title: "Regulatory & Disclosure Support",
        desc: "Align with CSRD, TCFD, TNFD, IFRS S1/S2 and build investor-grade ESG reports."
    },
    {
        icon: <Recycle size={40} strokeWidth={1.5} />,
        title: "Circular Economy & Taxonomy Alignment",
        desc: "Drive circular business models through Life Cycle Assessments (LCA) and ensure compliance with EU Taxonomy."
    },
    {
        icon: <TrendingUp size={40} strokeWidth={1.5} />,
        title: "Sustainable Finance Advisory",
        desc: "Support for ESG due diligence, green bonds, and sustainability-linked investment strategies."
    },
    {
        icon: <GraduationCap size={40} strokeWidth={1.5} />,
        title: "Training & Change Enablement",
        desc: "Strengthen internal ESG capabilities with executive coaching, customized workshops, and training."
    }
];

const AdvisorySolutions = () => {
    return (
        <section className="py-24 bg-[#F8F9FA]">
            <div className="container mx-auto px-8 max-w-[1200px]">
                <h2 className="text-center text-[2.5rem] text-[#002B49] mb-6 font-bold">Our Advisory Solutions</h2>
                <p className="text-center max-w-[800px] mx-auto mb-16 text-[#555] leading-relaxed">
                    At Aeiforo, we blend cutting-edge technology with innovative strategies to offer services designed for energy efficiency optimization, emission reduction, and sustainable growth.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {solutions.map((item, index) => (
                        <div key={index} className="bg-transparent p-4 rounded-lg transition-transform duration-200">
                            <div className="text-[#8CC63F] mb-6">{item.icon}</div>
                            <h3 className="text-lg text-[#002B49] font-bold mb-4 leading-snug">{item.title}</h3>
                            <p className="text-[0.95rem] text-[#666] leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AdvisorySolutions;
