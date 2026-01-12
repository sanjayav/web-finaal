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
}

export const resources: ResourceItem[] = [
    {
        id: "1",
        type: "article",
        title: "The State of Digital Product Passports 2026: A Comprehensive Guide",
        description: "Our annual deep-dive into the regulatory landscape, technical standards, and strategic implementation of DPPs across the EU and beyond.",
        date: "Jan 12, 2026",
        imageUrl: "/images/future-city.png",
        tags: ["Regulation", "DPP"],
        colSpan: 2,
        featured: true
    },
    {
        id: "2",
        type: "linkedin",
        title: "Excited to share that Aeiforo UK has been recognized as a top innovator in circular economy tech! 🌍✨",
        description: "This award belongs to our incredible engineering team who have been working confusingly hard on our new Traceability Engine...",
        date: "2 days ago",
        imageUrl: "/images/product-esg-concept.png",
        stats: { likes: 342 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk"
    },
    {
        id: "3",
        type: "linkedin",
        title: "Why Blockchain is the missing link in your Sustainability Strategy",
        description: "Transparency isn't just a buzzword; it's a data structure. Here's how immutable ledgers are solving the 'Greenwashing' problem once and for all. #Blockchain #Sustainability",
        date: "1 week ago",
        imageUrl: "/images/product-dashboard.png",
        stats: { likes: 189 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk"
    },
    {
        id: "4",
        type: "news",
        title: "Aeiforo Partners with Global Steel Giants for recycling initiative",
        description: "A landmark deal signed today in London ensures 100% digital tracking for over 5 million tons of scrap steel.",
        date: "Dec 20, 2025",
        imageUrl: "/images/industry-steel.png",
        tags: ["Press Release", "Partnership"],
        colSpan: 1
    },
    {
        id: "5",
        type: "linkedin",
        title: "Supply Chain visibility is no longer optional. The new EU Battery Regulation makes it clear...",
        description: "We've summarized the key 5 takeaways for compliance officers in the automotive sector. Swipe to read ➡️",
        date: "2 weeks ago",
        imageUrl: "/images/industry-transport.png",
        stats: { likes: 56 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk"
    },
    {
        id: "6",
        type: "article",
        title: "Decarbonizing Fashion: From Source to Shelf",
        description: "Analyzing the carbon footprint of a single t-shirt using real-time IoT data collection.",
        date: "Nov 15, 2025",
        imageUrl: "/images/tshirt_mockup_v2.png",
        tags: ["Fashion", "Case Study"],
        colSpan: 1
    },
    {
        id: "7",
        type: "linkedin",
        title: "Join us at the London Climate Tech Summit next week!",
        description: "Our CEO will be speaking about the future of AI in environmental regulation. Come say hi at Booth B42! 👋",
        date: "3 weeks ago",
        imageUrl: "/images/maze-crowd.png",
        stats: { likes: 210 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk"
    },
    {
        id: "8",
        type: "linkedin",
        title: "Developing for the Planet: An Open Letter to Software Engineers",
        description: "Code has carbon cost. Efficiency isn't just about speed; it's about energy. Let's discuss sustainable software patterns.",
        date: "1 month ago",
        imageUrl: "/images/maze-illu.png",
        stats: { likes: 890 },
        linkedinUrl: "https://uk.linkedin.com/company/aeiforo-uk"
    }
];
