
import Image from 'next/image';
import { ChevronDown, Video } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen bg-[#FDFBF7] pt-20 pb-16 px-6 md:px-12 overflow-hidden flex flex-col justify-center font-sans">
            {/* Background background */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-30" style={{ backgroundImage: 'radial-gradient(#E5E5E5 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="relative z-10 container mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center h-full">

                {/* Left Content */}
                <div className="flex flex-col items-start max-w-3xl">
                    <h1 className="text-[4rem] sm:text-[5rem] lg:text-[106px] leading-[1.05] tracking-[-0.09em] text-[#1E1E1E] font-light mb-10">
                        Research at the <br />
                        <span className="font-normal">pace of change</span>
                    </h1>
                    <p className="text-xl md:text-[1.35rem] leading-relaxed text-[#5E5E5E] max-w-[580px] mb-12 font-normal">
                        In a world moving faster than ever, Maze turns insights into clarity your team can act on
                    </p>
                    <div className="flex flex-wrap gap-4 items-center">
                        <button className="bg-[#1E1E1E] text-white px-9 py-4 rounded-lg font-medium text-[17px] hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/10">
                            Learn more
                        </button>
                        <button className="bg-transparent border border-[#1E1E1E]/20 text-[#1E1E1E] px-9 py-4 rounded-full font-medium text-[17px] hover:bg-[#1E1E1E]/5 transition-all hover:scale-105 active:scale-95">
                            Request a demo
                        </button>
                    </div>

                    {/* Cookie Icon Bottom Left - keeping as it adds character/was likely in original prompt context, though not explicitly in browser check */}
                    <div className="absolute bottom-6 left-6 md:left-12 cursor-pointer hover:scale-110 transition-transform">
                        <div className="w-12 h-12 bg-[#1E1E1E] rounded-full flex items-center justify-center text-white shadow-lg">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                                <path d="M8.5 8.5v.01" />
                                <path d="M16 15.5v.01" />
                                <path d="M12 12v.01" />
                                <path d="M11 17v.01" />
                                <path d="M7 14v.01" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Right Content - The Collage */}
                <div className="relative w-full h-[600px] lg:h-[800px] hidden lg:block">
                    {/* 1. Blue Pattern Card (Top Center-ish) */}
                    <div className="absolute top-[10%] left-[10%] w-[240px] h-[240px] bg-[#4F9CF9] rounded-[24px] overflow-hidden shadow-sm animate-fade-in-up hover:-translate-y-2 transition-transform duration-500 will-change-transform z-10">
                        <Image
                            src="/images/maze-crowd.png"
                            alt="People pattern"
                            fill
                            className="object-cover opacity-90 mix-blend-multiply"
                        />
                    </div>

                    {/* 2. Report Preview Card (Top Right) */}
                    <div className="absolute top-0 right-[-20px] w-[340px] bg-white rounded-[20px] shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] border border-gray-100/50 overflow-hidden animate-fade-in-up delay-150 z-20 hover:-translate-y-2 transition-transform duration-500 flex flex-col">
                        <div className="px-6 py-4 border-b border-gray-50 flex-none">
                            <span className="text-[11px] font-semibold text-gray-400">Report Preview</span>
                        </div>
                        <div className="p-6 pb-2 flex-none">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">BANKING APP REDESIGN</p>
                                    <h3 className="text-2xl font-semibold text-[#1E1E1E] leading-none tracking-tight">Discovery <br /> interviews</h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-[11px] text-gray-400 mb-0.5">Responses</p>
                                    <p className="text-2xl font-bold text-[#1E1E1E] leading-none mb-2">25</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative flex-grow w-full min-h-[140px] overflow-hidden">
                            <Image
                                src="/images/maze-report.png"
                                alt="Report Chart"
                                fill
                                className="object-cover object-bottom"
                            />
                        </div>
                    </div>

                    {/* 3. Unmoderated Study Card (Bottom Left) */}
                    <div className="absolute bottom-[20%] left-[-40px] w-[300px] bg-white rounded-[20px] p-6 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] border border-gray-100/50 animate-fade-in-up delay-300 z-30 hover:-translate-y-2 transition-transform duration-500">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-6 h-6 bg-[#8CC63F] rounded-[4px] flex items-center justify-center text-white text-[10px] font-bold">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /></svg>
                            </div>
                            <span className="text-[13px] font-medium text-[#1E1E1E]">Unmoderated study</span>
                        </div>

                        <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-2">
                            <Image
                                src="/images/maze-illu.png"
                                alt="Unmoderated Study Illustration"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* 5. Moderated Interview Card (Bottom Right) */}
                    <div className="absolute bottom-[10%] right-[-10px] w-[280px] bg-white rounded-[20px] p-3 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] border border-gray-100/50 animate-fade-in-up delay-500 z-40 hover:-translate-y-2 transition-transform duration-500">
                        <div className="flex items-center gap-2 mb-3 px-1 pt-1">
                            <div className="w-6 h-6 bg-[#4F9CF9] rounded-[4px] flex items-center justify-center text-white p-1">
                                <Video size={14} fill="currentColor" stroke="none" />
                            </div>
                            <span className="text-[13px] font-medium text-[#1E1E1E]">Moderated interview</span>
                        </div>
                        <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-[12px] overflow-hidden mb-3 group">
                            <Image
                                src="/images/maze-interview.png"
                                alt="Video call"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Player UI */}
                            <div className="absolute bottom-3 left-3 right-3 h-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
                                <div className="w-[60%] h-full bg-[#4F9CF9]"></div>
                            </div>
                            <div className="absolute bottom-[9px] left-[calc(60%-6px)] w-2.5 h-2.5 bg-white rounded-full border-[1.5px] border-[#4F9CF9] shadow-sm"></div>
                        </div>
                        <div className="px-1 pb-1">
                            <div className="px-3 py-1.5 bg-gray-50 rounded-md text-[11px] font-medium text-gray-500 inline-block border border-gray-100">
                                Feedback on direct deposit...
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20">
                <button className="bg-white px-5 py-2.5 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.06)] text-[13px] font-medium text-[#5E5E5E] flex items-center gap-2 hover:bg-gray-50 transition-colors border border-gray-100/50">
                    Scroll to continue <ChevronDown size={14} />
                </button>
            </div>
        </section>
    );
};

export default Hero;
