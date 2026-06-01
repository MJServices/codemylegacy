"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
};

const headerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const scaleReveal = {
  hidden: { opacity: 0, scale: 0.96, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.15 },
  },
};

export default function Portfolio() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  const startDrag = () => {
    isDragging.current = true;
  };

  useEffect(() => {
    const endDrag = () => {
      isDragging.current = false;
    };
    window.addEventListener("mouseup", endDrag);
    window.addEventListener("touchend", endDrag);
    return () => {
      window.removeEventListener("mouseup", endDrag);
      window.removeEventListener("touchend", endDrag);
    };
  }, []);

  return (
    <section id="portfolio" className="py-28 bg-bg-base relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute inset-0 noise-overlay opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Header */}
        <motion.div
          className="flex flex-col gap-4 mb-20 text-center max-w-3xl mx-auto"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs font-black uppercase tracking-widest text-brand-blue flex items-center justify-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
            <span>// PRODUCT SHOWCASE</span>
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5.5xl font-black uppercase text-black leading-[1.05]"
          >
            From Figma Design <br />
            <span className="text-brand-orange text-glow-orange">To Finished Code.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-sans text-base text-black/65 font-light max-w-xl mx-auto leading-relaxed border-t border-black/10 pt-4 mt-2"
          >
            Drag the sliding handle below to witness how we translate flat Figma wireframes (Right) into high-fidelity, interactive, and optimized React applications (Left).
          </motion.p>
        </motion.div>

        {/* Interactive Slider */}
        <motion.div
          variants={scaleReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div
            ref={containerRef}
            className="relative w-full h-[500px] md:h-[530px] rounded-2xl border-2 border-black bg-[#121820] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] overflow-hidden select-none cursor-ew-resize"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={startDrag}
            onTouchStart={startDrag}
          >
            {/* Design Blueprint / Figma Wireframe Side (Base Layer, visible on the right) */}
            <div className="absolute inset-0 w-full h-full p-6 font-mono text-xs flex flex-col justify-between bg-[#1A1F29] text-slate-400 select-none">
              
              <div className="bg-[#131722] p-3 border border-slate-700 flex items-center justify-between rounded-lg">
                <span className="font-bold text-xs">Figma Blueprint // landing-hero-v2.fig</span>
                <span className="text-slate-500 font-bold tracking-widest">[WIRE-SPEC-ONLY]</span>
              </div>

              <div className="flex-1 my-4 border border-dashed border-slate-700 bg-[#0F131A] overflow-hidden p-4 rounded-lg flex flex-col justify-between">
                <table className="w-full text-[10.5px] text-left border-collapse border border-slate-800 text-slate-500">
                  <thead>
                    <tr className="bg-[#131722] border-b border-slate-750 font-black text-slate-400">
                      <th className="p-2.5 border-r border-slate-850">COMPONENT_ID</th>
                      <th className="p-2.5 border-r border-slate-850">LAYOUT_TYPE</th>
                      <th className="p-2.5 border-r border-slate-850">PADDING_VAL</th>
                      <th className="p-2.5 border-r border-slate-850">FLEX_GROW</th>
                      <th className="p-2.5">ALIGNMENT</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-850 bg-[#131722]/50">
                      <td className="p-2.5 border-r border-slate-850">#NavbarFrame</td>
                      <td className="p-2.5 border-r border-slate-850">AutoLayout (Row)</td>
                      <td className="p-2.5 border-r border-slate-850">12px, 24px</td>
                      <td className="p-2.5 border-r border-slate-850">1 (Fill)</td>
                      <td className="p-2.5">SpaceBetween</td>
                    </tr>
                    <tr className="border-b border-slate-850">
                      <td className="p-2.5 border-r border-slate-850">#HeroHeader</td>
                      <td className="p-2.5 border-r border-slate-850">TextNode</td>
                      <td className="p-2.5 border-r border-slate-850">0px</td>
                      <td className="p-2.5 border-r border-slate-850">0 (Fixed)</td>
                      <td className="p-2.5">LeftAlign</td>
                    </tr>
                    <tr className="border-b border-slate-850 bg-[#131722]/50">
                      <td className="p-2.5 border-r border-slate-850">#StatCardGrid</td>
                      <td className="p-2.5 border-r border-slate-850">Grid (3 Col)</td>
                      <td className="p-2.5 border-r border-slate-850">16px</td>
                      <td className="p-2.5 border-r border-slate-850">1 (Fill)</td>
                      <td className="p-2.5">Center</td>
                    </tr>
                    <tr className="border-b border-slate-850">
                      <td className="p-2.5 border-r border-slate-850">#PreviewConsole</td>
                      <td className="p-2.5 border-r border-slate-850">AutoLayout (Col)</td>
                      <td className="p-2.5 border-r border-slate-850">24px</td>
                      <td className="p-2.5 border-r border-slate-850">0 (Fixed)</td>
                      <td className="p-2.5">RightAlign</td>
                    </tr>
                  </tbody>
                </table>
                <div className="mt-3 p-3 bg-slate-900/40 border border-slate-800 text-slate-500 text-[10px] font-bold leading-tight rounded-lg">
                  Layout spec matched perfectly. Export styles to Next.js Component configuration.
                </div>
              </div>

              <div className="bg-[#131722] p-2 text-center text-[10px] text-slate-500 border border-slate-800 rounded-md">
                Wireframe design ready for developer integration.
              </div>
            </div>

            {/* Modernized/Finished Side (Overlay Layer, visible on the left) */}
            <div
              className="absolute inset-0 w-full h-full bg-[#0A0F1D] p-6 font-sans text-xs flex flex-col justify-between text-slate-200 pointer-events-none z-10"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <div className="absolute inset-0 noise-overlay-dark opacity-30 pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-8.5 h-8.5 rounded-xl bg-brand-blue flex items-center justify-center font-black text-white shadow-[0_0_15px_rgba(65,105,225,0.4)] border border-black/10">
                    &lt;/&gt;
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-black text-sm text-white tracking-wide">LIVE INTERACTIVE APPLICATION</span>
                    <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>PRODUCTION READY // V1.0</span>
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full text-[10px] text-emerald-400 font-bold">
                    DESIGN MATCH: 100%
                  </div>
                </div>
              </div>

              {/* Advanced UI Metrics Row */}
              <div className="grid grid-cols-3 gap-4 my-5 relative z-10">
                <div className="bg-[#12192C]/80 border border-white/5 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden shadow-xs">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Design Integrity</span>
                  <span className="text-xl md:text-2.5xl font-display font-black text-white mt-1.5">Pixel Perfect</span>
                  <span className="text-[9px] text-emerald-400 font-bold mt-1">▲ Certified</span>
                </div>
                <div className="bg-[#12192C]/80 border border-white/5 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden shadow-xs">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">User Performance</span>
                  <span className="text-xl md:text-2.5xl font-display font-black text-brand-orange text-glow-orange mt-1.5">99/100</span>
                  <span className="text-[9px] text-emerald-400 font-bold mt-1">▲ Excellent score</span>
                </div>
                <div className="bg-[#12192C]/80 border border-white/5 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden shadow-xs">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Load Speed</span>
                  <span className="text-xl md:text-2.5xl font-display font-black text-brand-blue text-glow-blue mt-1.5">0.4s</span>
                  <span className="text-[9px] text-emerald-400 font-black mt-1">⚡ Sub-second response</span>
                </div>
              </div>

              {/* Elegant Bar Chart container */}
              <div className="flex-1 bg-[#12192C]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between min-h-0 relative z-10">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-display font-bold uppercase tracking-widest text-[10px] text-slate-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                    <span>Real-time User Analytics</span>
                  </span>
                  <span className="font-mono text-[9px] text-brand-blue hover:text-white transition-colors cursor-pointer font-bold">ACTIVE SESSIONS // PROD</span>
                </div>
                <div className="flex-1 flex items-end gap-2 border-b border-white/5 pb-2">
                  <div className="flex-1 bg-slate-800/80 hover:bg-brand-blue transition-colors rounded-t h-[40%]" />
                  <div className="flex-1 bg-slate-800/80 hover:bg-brand-blue transition-colors rounded-t h-[65%]" />
                  <div className="flex-1 bg-slate-800/80 hover:bg-brand-blue transition-colors rounded-t h-[55%]" />
                  <div className="flex-1 bg-slate-800/80 hover:bg-brand-blue transition-colors rounded-t h-[80%]" />
                  <div className="flex-1 bg-brand-orange text-glow-orange rounded-t h-[95%]" />
                </div>
                <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-2">
                  <span>08:00 AM</span>
                  <span>10:00 AM</span>
                  <span>12:00 PM</span>
                  <span>02:00 PM</span>
                  <span>04:00 PM</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4 text-[9px] text-slate-500 font-mono relative z-10">
                <span>Deploy Node: edge-asia-01</span>
                <span className="text-emerald-400 font-bold">UX Audit: Passed</span>
              </div>
            </div>

            {/* Divider Handle Slider Control */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-black z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border-2 border-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center pointer-events-auto cursor-ew-resize hover:bg-brand-orange hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
