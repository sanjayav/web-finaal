"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    User,
    Mail,
    Building2,
    Phone,
    Briefcase,
    MessageSquare,
    ArrowRight,
    CheckCircle2,
    Loader2,
    AlertCircle,
} from "lucide-react";

interface BookDemoModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ROLES = [
    "C-Suite / Executive",
    "Sustainability Manager",
    "Product Manager",
    "Compliance Officer",
    "IT / Technology",
    "Procurement",
    "Operations",
    "Consultant / Advisor",
    "Other",
];

type Status = "idle" | "loading" | "success" | "error";

export default function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        company: "",
        phone: "",
        role: "",
        message: "",
    });
    const [status, setStatus] = useState<Status>("idle");
    const [errorMsg, setErrorMsg] = useState("");
    const overlayRef = useRef<HTMLDivElement>(null);

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [isOpen, onClose]);

    // Lock body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMsg("");
        try {
            const res = await fetch("/api/book-demo", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Something went wrong.");
            setStatus("success");
        } catch (err: unknown) {
            setStatus("error");
            setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
        }
    };

    const handleReset = () => {
        setForm({ name: "", email: "", company: "", phone: "", role: "", message: "" });
        setStatus("idle");
        setErrorMsg("");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        ref={overlayRef}
                        key="backdrop"
                        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        key="modal"
                        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        <div
                            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
                            style={{
                                background: "linear-gradient(145deg, #0d1a14, #0a1510)",
                                border: "1px solid rgba(52,211,153,0.15)",
                                boxShadow:
                                    "0 0 0 1px rgba(52,211,153,0.08), 0 32px 80px rgba(0,0,0,0.6), 0 0 80px rgba(16,185,129,0.06)",
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Decorative glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-600/8 rounded-full blur-2xl pointer-events-none" />

                            {/* Header */}
                            <div className="relative px-8 pt-8 pb-6 border-b border-white/5">
                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 p-2 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all"
                                    aria-label="Close"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                <div className="flex items-center gap-3 mb-1">
                                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">
                                        Book a Demo
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold text-white">
                                    See Aeiforo in Action
                                </h2>
                                <p className="text-sm text-slate-400 mt-1">
                                    Fill in your details and we&apos;ll reach out to schedule your personalised demo.
                                </p>
                            </div>

                            {/* Body */}
                            <div className="relative px-8 py-6">
                                <AnimatePresence mode="wait">
                                    {status === "success" ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="flex flex-col items-center text-center py-10 gap-4"
                                        >
                                            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(52,211,153,0.2)]">
                                                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                                            </div>
                                            <h3 className="text-xl font-bold text-white">
                                                Request Received!
                                            </h3>
                                            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                                                Thanks, <span className="text-emerald-400 font-medium">{form.name}</span>! Our team will be in touch at{" "}
                                                <span className="text-emerald-400 font-medium">{form.email}</span> to schedule your demo.
                                            </p>
                                            <button
                                                onClick={() => { handleReset(); onClose(); }}
                                                className="mt-4 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all"
                                            >
                                                Close
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.form
                                            key="form"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            onSubmit={handleSubmit}
                                            className="space-y-4"
                                        >
                                            {/* Name + Email */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <FormField
                                                    label="Full Name"
                                                    required
                                                    icon={<User className="w-4 h-4" />}
                                                >
                                                    <input
                                                        name="name"
                                                        value={form.name}
                                                        onChange={handleChange}
                                                        required
                                                        placeholder="Jane Smith"
                                                        className={inputCls}
                                                    />
                                                </FormField>
                                                <FormField
                                                    label="Work Email"
                                                    required
                                                    icon={<Mail className="w-4 h-4" />}
                                                >
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        value={form.email}
                                                        onChange={handleChange}
                                                        required
                                                        placeholder="jane@company.com"
                                                        className={inputCls}
                                                    />
                                                </FormField>
                                            </div>

                                            {/* Company + Phone */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <FormField
                                                    label="Company"
                                                    required
                                                    icon={<Building2 className="w-4 h-4" />}
                                                >
                                                    <input
                                                        name="company"
                                                        value={form.company}
                                                        onChange={handleChange}
                                                        required
                                                        placeholder="Acme Corp"
                                                        className={inputCls}
                                                    />
                                                </FormField>
                                                <FormField
                                                    label="Phone (optional)"
                                                    icon={<Phone className="w-4 h-4" />}
                                                >
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        value={form.phone}
                                                        onChange={handleChange}
                                                        placeholder="+44 7700 000000"
                                                        className={inputCls}
                                                    />
                                                </FormField>
                                            </div>

                                            {/* Role */}
                                            <FormField
                                                label="Your Role"
                                                icon={<Briefcase className="w-4 h-4" />}
                                            >
                                                <select
                                                    name="role"
                                                    value={form.role}
                                                    onChange={handleChange}
                                                    className={`${inputCls} appearance-none`}
                                                >
                                                    <option value="">Select your role…</option>
                                                    {ROLES.map((r) => (
                                                        <option key={r} value={r}>
                                                            {r}
                                                        </option>
                                                    ))}
                                                </select>
                                            </FormField>

                                            {/* Message */}
                                            <FormField
                                                label="What would you like to see? (optional)"
                                                icon={<MessageSquare className="w-4 h-4" />}
                                            >
                                                <textarea
                                                    name="message"
                                                    value={form.message}
                                                    onChange={handleChange}
                                                    rows={3}
                                                    placeholder="Tell us about your use case, industry, or specific areas of interest…"
                                                    className={`${inputCls} resize-none`}
                                                />
                                            </FormField>

                                            {/* Error */}
                                            {status === "error" && (
                                                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                                    {errorMsg}
                                                </div>
                                            )}

                                            {/* Submit */}
                                            <button
                                                type="submit"
                                                disabled={status === "loading"}
                                                className="w-full mt-2 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all shadow-lg shadow-emerald-900/30"
                                            >
                                                {status === "loading" ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        Sending…
                                                    </>
                                                ) : (
                                                    <>
                                                        Request a Demo
                                                        <ArrowRight className="w-4 h-4" />
                                                    </>
                                                )}
                                            </button>

                                            <p className="text-center text-xs text-slate-600 pt-1">
                                                By submitting, you agree to be contacted by our team. No spam, ever.
                                            </p>
                                        </motion.form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

const inputCls =
    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 focus:bg-white/8 focus:ring-1 focus:ring-emerald-500/20 transition-all";

function FormField({
    label,
    required,
    icon,
    children,
}: {
    label: string;
    required?: boolean;
    icon?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400 uppercase tracking-wide">
                {icon && <span className="text-emerald-500/70">{icon}</span>}
                {label}
                {required && <span className="text-emerald-500">*</span>}
            </label>
            {children}
        </div>
    );
}
