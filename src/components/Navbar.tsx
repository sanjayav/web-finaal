'use client';

import Link from 'next/link';
import { Menu, ChevronDown } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="w-full h-20 flex items-center bg-white sticky top-0 z-[1000] shadow-sm">
            <div className="container mx-auto px-8 flex justify-between items-center w-full max-w-[1200px]">
                <Link href="/" className="text-[2.5rem] font-bold text-tertiary-grey flex items-center tracking-tighter">
                    aeifa<span className="text-primary-green">o</span>ro
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8 items-center">
                    <Link href="/" className="text-[#333] font-semibold text-base flex items-center gap-1 hover:text-primary-green transition-colors">Home</Link>
                    <Link href="/about" className="text-[#333] font-semibold text-base flex items-center gap-1 hover:text-primary-green transition-colors">About Us</Link>
                    <Link href="/services" className="text-[#333] font-semibold text-base flex items-center gap-1 hover:text-primary-green transition-colors">Services</Link>
                    <div className="relative cursor-pointer group h-20 flex items-center">
                        <span className="text-[#333] font-semibold text-base flex items-center gap-1 hover:text-primary-green transition-colors">
                            Platform <ChevronDown size={14} />
                        </span>
                        <div className="absolute top-14 left-0 pt-2 w-56 hidden group-hover:block z-50">
                            <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-2 overflow-hidden">
                                <Link
                                    href="/platform/compliance-ai"
                                    className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary-green rounded-lg transition-colors"
                                >
                                    Compliance AI
                                </Link>
                                <Link
                                    href="/platform"
                                    className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary-green rounded-lg transition-colors"
                                >
                                    Platform Overview
                                </Link>
                            </div>
                        </div>
                    </div>
                    <Link href="/industries" className="text-[#333] font-semibold text-base flex items-center gap-1 hover:text-primary-green transition-colors">Industries</Link>
                    <Link href="/work-with-us" className="text-[#333] font-semibold text-base flex items-center gap-1 hover:text-primary-green transition-colors">Work with Us</Link>
                    <div className="relative cursor-pointer group">
                        <span className="text-[#333] font-semibold text-base flex items-center gap-1 hover:text-primary-green transition-colors">Resources <ChevronDown size={14} /></span>
                    </div>
                </div>

                <button className="hidden md:block bg-[#8CC63F] text-white px-6 py-2.5 rounded-full font-semibold text-[0.95rem] hover:bg-[#7ab32e] transition-colors">
                    Contact Sales
                </button>

                {/* Mobile Menu Icon */}
                <div className="block md:hidden">
                    <Menu />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
