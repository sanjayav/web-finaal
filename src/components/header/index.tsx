"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { resources } from "@/data/resources"

import Image from "next/image"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import {
    Cloud,
    Share2,
    Globe,
    Leaf,
    Smartphone,
    Tags,
    Shield,
    FileText,
    BookOpen,
    Presentation,
    Newspaper,
    Calendar,
    Palette,
    Info,
    Briefcase,
    PenTool,
    Link2,
    Database,
    Brain,
    BarChart3,
    ArrowRight
} from "lucide-react"

const Header = () => {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b",
            isScrolled
                ? "bg-white/80 backdrop-blur-xl shadow-sm border-slate-200/50 py-2"
                : "bg-white/90 backdrop-blur-md border-transparent py-4"
        )}>
            <div className="flex h-[60px] items-center px-6 lg:px-12 max-w-[1600px] mx-auto justify-between transition-all duration-500">
                {/* Left Group: Logo + Navigation */}
                <div className="flex items-center gap-10">
                    {/* Logo */}
                    <Link href="/" className="flex items-center select-none cursor-pointer transform hover:scale-105 transition-transform duration-300">
                        <Image
                            src="/aeiforo-logo.png"
                            alt="Aeiforo Logo"
                            width={140}
                            height={40}
                            className="w-auto h-8 object-contain"
                            priority
                        />
                    </Link>

                    {/* Navigation */}
                    <NavigationMenu>
                        <NavigationMenuList className="gap-1">
                            {/* PLATFORM */}
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="bg-transparent hover:bg-black/5 focus:bg-black/5 data-[state=open]:bg-black/5 text-slate-700 font-medium text-[14px] h-9 px-4 rounded-full transition-all hover:text-emerald-700">
                                    Platform
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="w-full bg-white flex justify-center border-t border-slate-100 shadow-xl">
                                        <div className="w-full max-w-[1600px] flex p-2">
                                            {/* LEFT: Modules Grid */}
                                            <div className="flex-1 p-6 grid grid-cols-2 gap-4">
                                                <div className="group flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer border border-transparent hover:border-slate-100">
                                                    <div className="w-12 h-12 rounded-xl bg-emerald-100/50 flex items-center justify-center text-emerald-600 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                                        <Link2 className="w-6 h-6" strokeWidth={2} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-1">Chain of Custody</h4>
                                                        <p className="text-sm text-slate-500 leading-normal">Trace products from source to shelf with immutable proof.</p>
                                                    </div>
                                                </div>

                                                <Link href="/platform/reporting" className="group flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer border border-transparent hover:border-slate-100 block">
                                                    <div className="w-12 h-12 rounded-xl bg-teal-100/50 flex items-center justify-center text-teal-600 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                                        <Database className="w-6 h-6" strokeWidth={2} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-1">Blockchain Reporting</h4>
                                                        <p className="text-sm text-slate-500 leading-normal">Audit-ready compliance reports stored on-chain.</p>
                                                    </div>
                                                </Link>

                                                <Link href="/platform/compliance-ai" className="group flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer border border-transparent hover:border-slate-100">
                                                    <div className="w-12 h-12 rounded-xl bg-indigo-100/50 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                                        <Brain className="w-6 h-6" strokeWidth={2} />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <h4 className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">Compliance AI</h4>
                                                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700 uppercase tracking-wide">New</span>
                                                        </div>
                                                        <p className="text-sm text-slate-500 leading-normal">Automated regulatory analysis and risk mapping.</p>
                                                    </div>
                                                </Link>

                                                <div className="group flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer border border-transparent hover:border-slate-100">
                                                    <div className="w-12 h-12 rounded-xl bg-blue-100/50 flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                                        <BarChart3 className="w-6 h-6" strokeWidth={2} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-1">Sustainability Intel</h4>
                                                        <p className="text-sm text-slate-500 leading-normal">Real-time impact metrics and ESG performance.</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* RIGHT: Feature Card */}
                                            <div className="w-[400px] p-2">
                                                <div className="h-full w-full bg-slate-950 rounded-2xl p-8 relative overflow-hidden group cursor-pointer flex flex-col justify-between">
                                                    {/* Abstract Visuals */}
                                                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/20 transition-colors duration-700" />
                                                    <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-blue-500/10 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2" />

                                                    {/* Grid Overlay */}
                                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>

                                                    <div className="relative z-10">
                                                        <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/30">
                                                            <Share2 className="w-5 h-5 text-emerald-400" />
                                                        </div>
                                                        <h3 className="text-2xl font-bold text-white mb-2 leading-tight">The Aeiforo Engine</h3>
                                                        <p className="text-slate-400 text-sm leading-relaxed">
                                                            Connect your entire supply chain with the world&apos;s most advanced traceability operating system.
                                                        </p>
                                                    </div>

                                                    <div className="relative z-10 mt-8 flex items-center text-sm font-bold text-emerald-400 gap-2 group-hover:gap-3 transition-all">
                                                        Platform Overview <ArrowRight className="w-4 h-4" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            {/* SOLUTIONS */}
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="bg-transparent hover:bg-black/5 focus:bg-black/5 data-[state=open]:bg-black/5 text-slate-700 font-medium text-[14px] h-9 px-4 rounded-full transition-all hover:text-emerald-700">
                                    Solutions
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="w-full flex border-t border-slate-100">
                                        {/* Left Side - DPP in White */}
                                        <div className="flex-1 bg-white flex justify-center py-8">
                                            <div className="w-full max-w-[800px] px-12">
                                                <Link href="/dpp" className="group cursor-pointer block">
                                                    <div className="flex gap-6 items-start p-4 -ml-4 rounded-2xl hover:bg-slate-50 transition-colors">
                                                        <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-600/20 group-hover:scale-105 transition-transform">
                                                            <FileText className="w-8 h-8 text-white" strokeWidth={1.5} />
                                                        </div>
                                                        <div>
                                                            <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">Digital Product Passports (DPP)</h4>
                                                            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">Comprehensive digital identity for products throughout their lifecycle.</p>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Right Side - Passports in Dark */}
                                        <div className="flex-1 bg-slate-950 flex justify-center py-8 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-transparent pointer-events-none" />
                                            <div className="w-full max-w-[800px] px-12 flex flex-col justify-center relative z-10">
                                                <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 text-emerald-400">Industry Passports</h4>
                                                <div className="flex flex-col gap-2">
                                                    <Link href="/dpp/aluminium" className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 transition-colors group">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:border-emerald-500/50 transition-all">
                                                                <div className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-emerald-400 transition-colors"></div>
                                                            </div>
                                                            <span className="font-medium text-[15px] text-slate-300 group-hover:text-white transition-colors">Aluminium Passport</span>
                                                        </div>
                                                        <span className="text-slate-500 group-hover:translate-x-1 transition-transform">→</span>
                                                    </Link>
                                                    <Link href="/dpp/steel" className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 transition-colors group">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:border-emerald-500/50 transition-all">
                                                                <div className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-emerald-400 transition-colors"></div>
                                                            </div>
                                                            <span className="font-medium text-[15px] text-slate-300 group-hover:text-white transition-colors">Steel Passport</span>
                                                        </div>
                                                        <span className="text-slate-500 group-hover:translate-x-1 transition-transform">→</span>
                                                    </Link>
                                                    <Link href="/dpp/textile" className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 transition-colors group">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:border-emerald-500/50 transition-all">
                                                                <div className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-emerald-400 transition-colors"></div>
                                                            </div>
                                                            <span className="font-medium text-[15px] text-slate-300 group-hover:text-white transition-colors">Textile Passport</span>
                                                        </div>
                                                        <span className="text-slate-500 group-hover:translate-x-1 transition-transform">→</span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>



                            {/* PRICING */}
                            <NavigationMenuItem>
                                <Link href="#" legacyBehavior passHref>
                                    <NavigationMenuLink className="bg-transparent hover:bg-black/5 focus:bg-black/5 text-slate-700 font-medium text-[14px] h-9 px-4 rounded-full transition-all hover:text-emerald-700 flex items-center">
                                        Pricing
                                    </NavigationMenuLink>
                                </Link>
                            </NavigationMenuItem>

                            {/* RESOURCES */}
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="bg-transparent hover:bg-black/5 focus:bg-black/5 data-[state=open]:bg-black/5 text-slate-700 font-medium text-[14px] h-9 px-4 rounded-full transition-all hover:text-emerald-700">
                                    Resources
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="w-full bg-white flex justify-center shadow-lg border-t border-slate-100">
                                        <div className="w-full max-w-[1600px] p-8 grid grid-cols-12 gap-8">
                                            {/* Column 1: Featured Card (Span 3) */}
                                            {(() => {
                                                const featuredResource = resources.find(r => r.featured) || resources[0];
                                                return (
                                                    <Link href="/resources" className="col-span-3 rounded-2xl overflow-hidden relative group cursor-pointer flex-shrink-0 bg-[#064e3b] text-white h-[420px] shadow-2xl block">
                                                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                                                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 to-transparent"></div>

                                                        {featuredResource.imageUrl && (
                                                            <div className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity duration-700">
                                                                <Image src={featuredResource.imageUrl} alt={featuredResource.title} fill className="object-cover" />
                                                            </div>
                                                        )}

                                                        <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                                                            <div>
                                                                <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-wider mb-4 border border-white/20">Featured</span>
                                                                <h3 className="text-2xl font-light leading-tight tracking-wide text-white line-clamp-4">{featuredResource.title}</h3>
                                                            </div>

                                                            <div className="mt-auto">
                                                                <p className="text-[13px] text-emerald-100/80 mb-6 leading-relaxed line-clamp-3">
                                                                    {featuredResource.description}
                                                                </p>
                                                                <Button className="w-full bg-white text-emerald-900 hover:bg-emerald-50 border-0 h-10 text-[14px] font-bold rounded-lg shadow-lg pointer-events-none">
                                                                    View Insights
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                );
                                            })()}

                                            {/* Column 2: News Feed (Span 4) */}
                                            <div className="col-span-4 flex flex-col gap-4">
                                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Latest Updates</h4>
                                                {resources
                                                    .filter(r => !r.featured && (r.type === 'news' || r.type === 'linkedin'))
                                                    .slice(0, 2)
                                                    .map((item) => (
                                                        <Link
                                                            key={item.id}
                                                            href={item.linkedinUrl || "/resources"}
                                                            target={item.linkedinUrl ? "_blank" : "_self"}
                                                            className="flex-1 border border-slate-100 rounded-xl p-4 hover:border-emerald-500/30 hover:shadow-lg transition-all cursor-pointer flex gap-4 group bg-slate-50/50 hover:bg-white"
                                                        >
                                                            <div className="flex-1 flex flex-col items-start min-w-0">
                                                                <div className="flex items-center gap-2 mb-2">
                                                                    <span className={cn(
                                                                        "px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide",
                                                                        item.type === 'linkedin' ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"
                                                                    )}>
                                                                        {item.type}
                                                                    </span>
                                                                    <span className="text-[11px] text-slate-400">{item.date}</span>
                                                                </div>
                                                                <h4 className="font-semibold text-[13px] mb-2 leading-relaxed text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2">
                                                                    {item.title}
                                                                </h4>
                                                                <div className="mt-auto flex items-center text-[11px] font-bold text-slate-400 group-hover:text-emerald-600 transition-colors uppercase tracking-wide">
                                                                    Read post →
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    ))}
                                            </div>

                                            {/* Column 3: Resource Links (Span 5) */}
                                            <div className="col-span-5 grid grid-cols-2 gap-x-6 gap-y-6 py-4 pl-4 content-start">
                                                <Link href="/resources?tab=Article"><ResourceLink icon={<PenTool className="w-4 h-4" />} title="Insights Blog" subtitle="News, trends & perspectives" /></Link>
                                                <Link href="/resources?tab=Webinar"><ResourceLink icon={<Presentation className="w-4 h-4" />} title="Webinars" subtitle="On-demand content" /></Link>
                                                <Link href="/resources?tab=Report"><ResourceLink icon={<FileText className="w-4 h-4" />} title="Whitepapers" subtitle="In-depth reports" /></Link>
                                                <Link href="/resources?tab=News"><ResourceLink icon={<Newspaper className="w-4 h-4" />} title="Newsroom" subtitle="Latest coverage" /></Link>
                                                <Link href="/resources"><ResourceLink icon={<Calendar className="w-4 h-4" />} title="Events" subtitle="Meet us in real life" /></Link>
                                                <Link href="/resources"><ResourceLink icon={<Palette className="w-4 h-4" />} title="Media Kit" subtitle="Brand assets & guides" /></Link>
                                            </div>
                                        </div>
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            {/* COMPANY */}
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="bg-transparent hover:bg-black/5 focus:bg-black/5 data-[state=open]:bg-black/5 text-slate-700 font-medium text-[14px] h-9 px-4 rounded-full transition-all hover:text-emerald-700">
                                    Company
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="w-full bg-white flex justify-center border-t border-slate-100">
                                        <div className="flex gap-8 p-6 w-full max-w-[1200px]">
                                            <MenuItem
                                                icon={<Info className="w-5 h-5 text-emerald-600" strokeWidth={2} />}
                                                title="About Aeiforo"
                                                description="Bringing intelligence to the world."
                                                iconBg="bg-emerald-50 w-10 h-10 rounded-lg"
                                                vertical={false}
                                                titleClassName="text-[14px] font-bold text-slate-900"
                                                descClassName="text-[13px] text-slate-500"
                                            />
                                            <Link href="/careers" className="block">
                                                <MenuItem
                                                    icon={<Briefcase className="w-5 h-5 text-emerald-600" strokeWidth={2} />}
                                                    title="Careers"
                                                    description="Join our mission for the planet."
                                                    iconBg="bg-emerald-50 w-10 h-10 rounded-lg"
                                                    vertical={false}
                                                    titleClassName="text-[14px] font-bold text-slate-900"
                                                    descClassName="text-[13px] text-slate-500"
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* Right Group: Actions */}
                <div className="flex items-center gap-6">
                    <Link href="/login" className="text-[14px] font-semibold text-slate-700 hover:text-emerald-700 transition-colors hidden lg:block">
                        Login
                    </Link>
                    <Button className={cn(
                        "rounded-full px-6 font-bold h-[44px] text-[15px] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5",
                        "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:border-emerald-400 border border-transparent"
                    )}>
                        Contact Sales
                    </Button>
                </div>
            </div>
        </div>
    )
}

// Helper components for consistency and cleaner JSX
const MenuItem = ({
    icon,
    title,
    description,
    iconBg,
    vertical = false,
    titleClassName,
    descClassName
}: {
    icon: React.ReactNode,
    title: string,
    description: string,
    iconBg: string,
    vertical?: boolean,
    titleClassName?: string,
    descClassName?: string
}) => {
    return (
        <div className={cn("group flex gap-4 cursor-pointer p-3 rounded-xl hover:bg-slate-50 transition-all", vertical ? "flex-col items-start gap-2" : "items-center")}>
            <div className={cn("flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 shadow-sm", iconBg)}>
                {icon}
            </div>
            <div className="flex flex-col">
                <span className={cn("font-semibold text-slate-900 mb-0.5 group-hover:text-emerald-700 transition-colors", titleClassName)}>{title}</span>
                <span className={cn("text-slate-500", descClassName)}>{description}</span>
            </div>
        </div>
    )
}

const ResourceLink = ({ icon, title, subtitle }: { icon: React.ReactNode, title: string, subtitle: string }) => {
    return (
        <div className="flex gap-3 group cursor-pointer items-start p-2 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center flex-shrink-0 text-slate-500 group-hover:text-emerald-600 group-hover:border-emerald-200 transition-colors shadow-sm">
                {icon}
            </div>
            <div>
                <h5 className="font-bold text-[14px] text-slate-800 mb-0.5 group-hover:text-emerald-700 transition-colors">{title}</h5>
                <p className="text-[12px] text-slate-400 group-hover:text-slate-500 transition-colors">{subtitle}</p>
            </div>
        </div>
    )
}

export default Header;
