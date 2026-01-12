export default function Loading() {
    return (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#020617] text-emerald-500">
            <div className="relative flex flex-col items-center gap-4">
                {/* Logo Pulse */}
                <div className="relative w-16 h-16">
                    {/* Core */}
                    <div className="absolute inset-0 rounded-full bg-emerald-500 blur-xl opacity-20 animate-pulse" />
                    <div className="absolute inset-0 rounded-full border-2 border-emerald-500/30 border-t-emerald-400 animate-spin transition-all duration-1000" />

                    {/* Inner Icon */}
                    <div className="absolute inset-0 grid place-items-center">
                        <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
                    </div>
                </div>

                {/* Text Scramble / Loading Effect */}
                <div className="flex items-center gap-1">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-500/70 animate-pulse">
                        Loading
                    </span>
                    <span className="flex gap-0.5">
                        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-bounce" />
                    </span>
                </div>
            </div>
        </div>
    );
}
