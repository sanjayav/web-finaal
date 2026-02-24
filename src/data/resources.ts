export type ResourceType = "linkedin" | "article" | "news";

export interface ResourceItem {
    id: string;
    type: ResourceType;
    title: string;
    description: string;
    date: string;
    imageUrl?: string;
    linkedinUrl?: string;
    tags?: string[];
    stats?: { likes: number; comments?: number };
    featured?: boolean;
    colSpan?: 1 | 2;
    readTime?: string;
}

export const resources: ResourceItem[] = [
    {
        id: "1",
        type: "article",
        title: "The State of Digital Product Passports 2026: A Comprehensive Guide",
        description:
            "Our annual deep-dive into the regulatory landscape, technical standards, and strategic implementation of DPPs across the EU and beyond. From the Ecodesign Regulation to sector-specific mandates — everything you need to know to stay ahead.",
        date: "Jan 12, 2026",
        imageUrl: "/images/future-city.png",
        tags: ["Regulation", "DPP"],
        colSpan: 2,
        featured: true,
        readTime: "8 min read",
    },
    {
        id: "2",
        type: "linkedin",
        title: "Excited to share that Aeiforo UK has been recognised as a top innovator in circular economy tech! 🌍✨",
        description:
            "This award belongs to our incredible engineering and product teams who have been working relentlessly on our new Traceability Engine — the most advanced on-chain evidence layer ever built for sustainability compliance.",
        date: "2 days ago",
        imageUrl: "/images/product-esg-concept.png",
        stats: { likes: 342, comments: 28 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk",
    },
    {
        id: "3",
        type: "linkedin",
        title: "Why Blockchain is the missing link in your Sustainability Strategy",
        description:
            "Transparency isn't just a buzzword — it's a data structure. Here's how immutable ledgers are solving the 'Greenwashing' problem once and for all. A thread on how Merkle-root proofs change the audit game. #Blockchain #Sustainability",
        date: "1 week ago",
        imageUrl: "/images/product-dashboard.png",
        stats: { likes: 189, comments: 14 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk",
    },
    {
        id: "4",
        type: "news",
        title: "Aeiforo Partners with Global Steel Giants for Digital Recycling Initiative",
        description:
            "A landmark deal signed in London ensures 100% digital tracking for over 5 million tonnes of scrap steel annually — a first for the industry and a blueprint for the future of materials traceability.",
        date: "Dec 20, 2025",
        imageUrl: "/images/industry-steel.png",
        tags: ["Press Release", "Partnership"],
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk",
        colSpan: 1,
    },
    {
        id: "5",
        type: "linkedin",
        title: "Supply Chain visibility is no longer optional. The EU Battery Regulation makes it crystal clear…",
        description:
            "We've summarised the 5 key takeaways compliance officers in automotive need to act on now. Missed our webinar? Here's your catch-up. ➡️ #EUBatteryRegulation #SupplyChain",
        date: "2 weeks ago",
        imageUrl: "/images/industry-transport.png",
        stats: { likes: 56, comments: 4 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk",
    },
    {
        id: "6",
        type: "article",
        title: "Decarbonising Fashion: From Source to Shelf",
        description:
            "We analysed the full carbon footprint of a single cotton t-shirt using real-time IoT sensors, satellite data, and on-chain provenance records. The results are striking — and entirely preventable.",
        date: "Nov 15, 2025",
        imageUrl: "/images/tshirt_mockup_v2.png",
        tags: ["Fashion", "Case Study"],
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk",
        colSpan: 1,
        readTime: "6 min read",
    },
    {
        id: "7",
        type: "linkedin",
        title: "Join us at the London Climate Tech Summit next week! 🌱",
        description:
            "Our CEO will be speaking about the future of AI in environmental regulation and how DPPs are reshaping product design. Come say hello at Booth B42 and grab a copy of our new whitepaper!",
        date: "3 weeks ago",
        imageUrl: "/images/maze-crowd.png",
        stats: { likes: 210, comments: 19 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk",
    },
    {
        id: "8",
        type: "linkedin",
        title: "Developing for the Planet: An Open Letter to Software Engineers",
        description:
            "Code has a carbon cost. Efficiency isn't just about speed — it's about energy. In this post, our engineering lead shares sustainable software patterns that every dev team should adopt in 2026.",
        date: "1 month ago",
        imageUrl: "/images/maze-illu.png",
        stats: { likes: 890, comments: 73 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk",
    },
];
