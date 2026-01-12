"use client";

export default function EnterpriseExample() {
    return (
        <div className="py-12 bg-transparent border-b border-emerald-500/10 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70">
                    {["Multi-tenant", "Role-Based Access", "Audit Logs", "Version Control", "Chain Agnostic", "Evidence Traceability"].map((badge, i) => (
                        <div key={i} className="px-4 py-2 border border-emerald-500/20 rounded-full text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-900/20 transition-colors cursor-default">
                            {badge}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
