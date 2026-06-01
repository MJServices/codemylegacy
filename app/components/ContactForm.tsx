"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const formCard = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const, delay: 0.12 },
  },
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        if (data.previewUrl) {
          setPreviewUrl(data.previewUrl);
        }
        setFormData({ name: "", email: "", company: "", message: "" });
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to submit the form. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 bg-[#EDEDED] border-t-2 border-black/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
      <div className="absolute inset-0 noise-overlay opacity-15 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Header */}
        <motion.div
          className="flex flex-col gap-4 mb-16 text-center"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs font-black uppercase tracking-widest text-brand-orange flex items-center justify-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span>// START A CONVERSATION</span>
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5.5xl font-black uppercase text-black leading-tight"
          >
            Let&apos;s Build Something Great.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-sans text-base text-black/65 font-light max-w-lg mx-auto leading-relaxed border-t border-black/10 pt-4 mt-2"
          >
            Ready to turn your design or app idea into code? Fill out the parameters below, and our engineering studio will prepare a custom proposal for your project.
          </motion.p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          variants={formCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-white rounded-2xl border-2 border-black p-8 md:p-12 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
        >
          {/* Decorative Panel Details */}
          <span className="absolute top-2 left-2 font-mono text-[8px] text-black/20 font-bold tracking-widest">
            [SYS-COM-INITIATOR-ON]
          </span>
          <span className="absolute top-2 right-2 font-mono text-[8px] text-black/20 font-bold">
            LATENCY_PING: 0ms // LOCALHOST
          </span>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="py-12 text-center flex flex-col items-center gap-6"
            >
              <div className="w-16 h-16 rounded-2xl border-2 border-black bg-emerald-500/10 flex items-center justify-center text-emerald-500 shadow-[3px_3px_0px_0px_rgba(16,185,129,0.3)] animate-bounce">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="font-display text-2.5xl font-black uppercase text-black tracking-tight text-glow-orange mt-2">
                TRANSMISSION SUCCESSFUL
              </h3>
              <p className="font-sans text-sm text-black/65 font-light max-w-sm leading-relaxed">
                Thank you for reaching out! Our team will review your project specs and get back to you within 24 hours.
              </p>
              {previewUrl && (
                <div className="mt-2 p-4 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700 max-w-md text-left">
                  <p className="font-bold mb-1">Local Testing Mode Enabled</p>
                  <p className="mb-2">Your test message has been caught in a test inbox since no custom SMTP keys are defined in environment variables. You can preview it here:</p>
                  <a
                    href={previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-blue-900 font-bold hover:text-blue-950 flex items-center gap-1.5"
                  >
                    <span>View Test Email Inbox</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                </div>
              )}
              <button
                onClick={() => {
                  setSubmitted(false);
                  setPreviewUrl(null);
                }}
                className="mt-6 px-6 py-3 rounded-xl border-2 border-black font-mono text-xs font-black uppercase tracking-wider bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all duration-300 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
              >
                Send Another Request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-sans relative z-10 mt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-mono text-[10px] font-black text-black/55 uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-brand-orange" />
                    <span>Full Name</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-black/10 focus:border-black bg-slate-50 focus:bg-white focus:outline-none transition-all duration-300 text-sm text-black placeholder:text-black/30 font-bold"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-[10px] font-black text-black/55 uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-brand-blue" />
                    <span>Email Address</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-black/10 focus:border-black bg-slate-50 focus:bg-white focus:outline-none transition-all duration-300 text-sm text-black placeholder:text-black/30 font-bold"
                  />
                </div>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-2">
                <label htmlFor="company" className="font-mono text-[10px] font-black text-black/55 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-brand-orange" />
                  <span>Company Name</span>
                </label>
                <input
                  type="text"
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Enter your company name"
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-black/10 focus:border-black bg-slate-50 focus:bg-white focus:outline-none transition-all duration-300 text-sm text-black placeholder:text-black/30 font-bold"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-[10px] font-black text-black/55 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-brand-orange" />
                  <span>Describe Your Project</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project goals, target audience, preferred platforms, or design specifications..."
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-black/10 focus:border-black bg-slate-50 focus:bg-white focus:outline-none transition-all duration-300 text-sm text-black placeholder:text-black/30 font-bold resize-none"
                />
              </div>

              {error && (
                <div className="p-4 bg-rose-50 border border-rose-250 text-rose-700 text-xs font-bold rounded-xl text-left">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className={`mt-4 py-4 rounded-xl bg-brand-orange text-white font-sans text-xs font-black uppercase tracking-widest border-2 border-black shadow-[4px_4px_0px_0px_rgba(65,105,225,1)] hover:bg-brand-blue hover:shadow-[4px_4px_0px_0px_rgba(255,69,0,1)] transition-all duration-300 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 group cursor-pointer ${
                  loading ? "opacity-60 cursor-wait" : ""
                }`}
              >
                <span>{loading ? "SENDING REQUEST..." : "SUBMIT YOUR PROJECT REQUEST"}</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
