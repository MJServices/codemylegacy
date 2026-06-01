"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

/* ─── animation variants ─── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const codeVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 } },
};

/* ─── animated counter ─── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3.5);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return <span ref={ref} className="font-display font-black tracking-tight">{count}{suffix}</span>;
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"wireframe" | "code">("wireframe");
  const [buildProgress, setBuildProgress] = useState(100);
  const [performanceScore, setPerformanceScore] = useState(98);
  const [isCompiling, setIsCompiling] = useState(false);

  /* parallax orbs */
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const orb1Y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [0, -150]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isCompiling) {
      timer = setInterval(() => {
        setPerformanceScore((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsCompiling(false);
            setActiveTab("code");
            return 100;
          }
          return prev + 1;
        });
        setBuildProgress((prev) => Math.min(prev + 5, 100));
      }, 40);
    }
    return () => clearInterval(timer);
  }, [isCompiling]);

  const handleCompileClick = () => {
    setIsCompiling(true);
    setBuildProgress(0);
    setPerformanceScore(90);
    setActiveTab("wireframe");
  };

  const resetConsole = () => {
    setActiveTab("wireframe");
    setBuildProgress(100);
    setPerformanceScore(98);
    setIsCompiling(false);
  };

  const highlightedWireframe = [
    [{ text: "# Figma Layout Spec: landing-hero-section", type: "comment" }],
    [
      { text: "Frame ", type: "keyword" },
      { text: "HeroContainer", type: "function" },
      { text: " {", type: "plain" }
    ],
    [
      { text: "  width: ", type: "keyword-alt" },
      { text: '"100vw"', type: "string" },
      { text: "; height: ", type: "keyword-alt" },
      { text: '"100vh"', type: "string" }
    ],
    [
      { text: "  layout: ", type: "keyword-alt" },
      { text: "AutoLayout", type: "type" },
      { text: "; direction: ", type: "keyword-alt" },
      { text: "Horizontal", type: "type" }
    ],
    [
      { text: "  padding: ", type: "keyword-alt" },
      { text: "Desktop(120px, 48px)", type: "plain" }
    ],
    [],
    [
      { text: "  Frame ", type: "keyword" },
      { text: "LeftHeroText", type: "function" },
      { text: " {", type: "plain" }
    ],
    [
      { text: "    fontFamily: ", type: "keyword-alt" },
      { text: '"Space Grotesk"', type: "string" }
    ],
    [
      { text: "    fontSize: ", type: "keyword-alt" },
      { text: "72px", type: "number" },
      { text: "; fontWeight: ", type: "keyword-alt" },
      { text: "900", type: "number" }
    ],
    [
      { text: "    lineHeight: ", type: "keyword-alt" },
      { text: "95%", type: "number" },
      { text: "; letterSpacing: ", type: "keyword-alt" },
      { text: "-0.04em", type: "string" }
    ],
    [
      { text: "    color: ", type: "keyword-alt" },
      { text: "RoyalBlue", type: "type" },
      { text: " -> ", type: "plain" },
      { text: "OrangeRed", type: "type" }
    ],
    [{ text: "  }", type: "plain" }],
    [],
    [
      { text: "  Frame ", type: "keyword" },
      { text: "RightInteractiveConsole", type: "function" },
      { text: " {", type: "plain" }
    ],
    [
      { text: "    border: ", type: "keyword-alt" },
      { text: '"2px solid #000"', type: "string" }
    ],
    [
      { text: "    shadow: ", type: "keyword-alt" },
      { text: "Neobrutalist(10px)", type: "plain" }
    ],
    [{ text: "  }", type: "plain" }],
    [{ text: "}", type: "plain" }]
  ];

  const highlightedCode = [
    [{ text: "// Crafted by Code My Legacy Studio (React 19 & Next.js App Router)", type: "comment" }],
    [
      { text: "import ", type: "keyword" },
      { text: "{ motion } ", type: "plain" },
      { text: "from ", type: "keyword" },
      { text: '"framer-motion"', type: "string" },
      { text: ";", type: "plain" }
    ],
    [
      { text: "import ", type: "keyword" },
      { text: "{ Image } ", type: "plain" },
      { text: "from ", type: "keyword" },
      { text: '"next/image"', type: "string" },
      { text: ";", type: "plain" }
    ],
    [],
    [
      { text: "export default function ", type: "keyword" },
      { text: "HeroShowcase", type: "function" },
      { text: "() {", type: "plain" }
    ],
    [
      { text: "  return (", type: "plain" }
    ],
    [
      { text: "    <motion.section ", type: "type" },
      { text: "className=", type: "keyword-alt" },
      { text: '"relative flex overflow-hidden"', type: "string" },
      { text: ">", type: "plain" }
    ],
    [
      { text: "      <div ", type: "type" },
      { text: "className=", type: "keyword-alt" },
      { text: '"max-w-7xl mx-auto flex items-center"', type: "string" },
      { text: ">", type: "plain" }
    ],
    [
      { text: "        <HeroText ", type: "type" },
      { text: "title=", type: "keyword-alt" },
      { text: '"WE BUILD HIGH-END WEB & APP PRODUCTS"', type: "string" },
      { text: " />", type: "plain" }
    ],
    [
      { text: "        <InteractivePreview ", type: "type" },
      { text: "quality=", type: "keyword-alt" },
      { text: "{100}", type: "number" },
      { text: " speed=", type: "keyword-alt" },
      { text: '"sub-second"', type: "string" },
      { text: " />", type: "plain" }
    ],
    [
      { text: "      </div>", type: "plain" }
    ],
    [
      { text: "    </motion.section>", type: "plain" }
    ],
    [
      { text: "  );", type: "plain" }
    ],
    [{ text: "}", type: "plain" }]
  ];

  const getTokenStyle = (type: string) => {
    switch (type) {
      case "comment":
        return "text-slate-550 italic";
      case "keyword":
        return "text-[#F43F5E] font-bold";
      case "keyword-alt":
        return "text-[#3B82F6] font-semibold";
      case "function":
        return "text-[#60A5FA] font-medium";
      case "string":
        return "text-[#34D399] font-medium";
      case "type":
        return "text-[#FB923C]";
      case "number":
        return "text-[#A78BFA]";
      default:
        return "text-slate-200";
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pt-36 pb-24 flex flex-col justify-center bg-bg-base bg-grid-pattern overflow-hidden"
    >
      {/* Premium ambient light layers */}
      <div className="absolute inset-0 noise-overlay opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-44 bg-linear-to-b from-white/30 to-transparent pointer-events-none" />

      {/* Floating dynamic backdrop glows */}
      <motion.div
        style={{ y: orb1Y }}
        className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-brand-orange/8 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        style={{ y: orb2Y }}
        className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10 w-full">
        
        {/* Left Side Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col gap-7 text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Status Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center self-start gap-2.5 px-4 py-1.5 rounded-full border border-black/10 bg-white/80 backdrop-blur-md text-xs font-mono font-bold uppercase tracking-wider text-black shadow-xs premium-glow-orange"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
            </span>
            <span className="text-brand-blue">Web &amp; Mobile App Development Agency</span>
            <span className="text-black/25 font-light">|</span>
            <span className="text-black/80 font-semibold tracking-widest">Open for Bookings</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl md:text-7.5xl font-black tracking-tight text-black leading-[1.02] uppercase"
          >
            We Build Apps <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-brand-orange text-glow-orange">
              That Drive Growth
            </span> <br />
            &amp; Scale Brands.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-lg md:text-xl text-black/75 max-w-xl font-light leading-relaxed"
          >
            An elite digital product agency. We combine cutting-edge UI/UX design, custom web development, and mobile app engineering into high-converting products that accelerate your business.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#contact"
              className="group px-9 py-4.5 rounded-2xl bg-brand-orange text-white font-sans text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(65,105,225,1)] hover:bg-brand-blue hover:shadow-[4px_4px_0px_0px_rgba(255,69,0,1)] hover:-translate-y-0.5 transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2"
            >
              <span>Work With Us</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a
              href="/portfolio"
              className="px-9 py-4.5 rounded-2xl bg-white text-black font-sans text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center"
            >
              Explore Case Studies
            </a>
          </motion.div>

          {/* Key Metrics */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-10 mt-6 border-t border-black/10"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-4xl md:text-5xl font-black text-brand-orange leading-none text-glow-orange">
                <AnimatedCounter target={35} suffix="%" />
              </span>
              <span className="font-mono text-[10px] text-black/55 uppercase font-bold tracking-widest mt-1">
                Avg Revenue Lift
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-4xl md:text-5xl font-black text-brand-blue leading-none text-glow-blue">
                <AnimatedCounter target={99} suffix="%" />
              </span>
              <span className="font-mono text-[10px] text-black/55 uppercase font-bold tracking-widest mt-1">
                User Satisfaction
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-4xl md:text-5xl font-black text-black leading-none">
                <AnimatedCounter target={100} suffix="%" />
              </span>
              <span className="font-mono text-[10px] text-black/55 uppercase font-bold tracking-widest mt-1">
                On-Time Delivery
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Dynamic Studio Console (Right Side) */}
        <motion.div
          className="lg:col-span-5 w-full flex flex-col"
          variants={codeVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="w-full rounded-2xl border-2 border-black bg-[#0A0F1E] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative">
            <div className="absolute inset-0 noise-overlay-dark opacity-40 pointer-events-none" />

            {/* Console Header */}
            <div className="bg-[#131A30] px-5 py-4 border-b-2 border-black flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-black/10" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-black/10" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-black/10" />
              </div>
              <div className="font-mono text-[10px] text-slate-400 font-black tracking-widest uppercase select-none flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                <span>design-to-code.sh</span>
              </div>
              <div className="w-4" />
            </div>

            {/* Dashboard metrics inside Terminal */}
            <div className="px-6 py-4 bg-[#0F162A] border-b border-white/5 flex items-center justify-between text-[11px] font-mono relative z-10">
              <div className="flex items-center gap-2 text-white/80">
                <span className="w-2 h-2 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(255,69,0,0.8)]" />
                <span className="text-slate-400">Lighthouse Performance:</span>
                <span
                  className={`font-black tracking-wider transition-custom ${
                    performanceScore > 95 ? "text-green-400 text-glow-green" : "text-brand-orange text-glow-orange animate-pulse"
                  }`}
                >
                  {performanceScore}%
                </span>
              </div>
              <div className="text-slate-400">
                Build: <span className="text-brand-blue font-black text-glow-blue">{buildProgress}%</span>
              </div>
            </div>

            {/* Code Box */}
            <div className="p-6 h-[330px] overflow-y-auto font-mono text-[11.5px] leading-[1.6] text-slate-300 relative select-none scrollbar-thin bg-[#0A0F1D]">
              
              {/* Scan Beam effect */}
              {isCompiling && (
                <div className="absolute left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-brand-blue to-transparent shadow-[0_0_15px_3px_rgba(65,105,225,0.8)] animate-[bounce_2s_infinite] pointer-events-none z-10" />
              )}

              {/* Tabs for switching file views */}
              <div className="flex items-center gap-2 mb-4 text-[10px] relative z-10">
                <button
                  onClick={() => !isCompiling && setActiveTab("wireframe")}
                  className={`px-3 py-1.5 rounded-lg border border-black/40 font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeTab === "wireframe"
                      ? "bg-brand-orange text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border-black"
                      : "bg-[#161F38] text-slate-400 hover:text-white hover:bg-[#1E2A4C]"
                  }`}
                  disabled={isCompiling}
                >
                  layout-spec.fig
                </button>
                <button
                  onClick={() => !isCompiling && setActiveTab("code")}
                  className={`px-3 py-1.5 rounded-lg border border-black/40 font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeTab === "code"
                      ? "bg-brand-blue text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border-black"
                      : "bg-[#161F38] text-slate-400 hover:text-white hover:bg-[#1E2A4C]"
                  }`}
                  disabled={isCompiling}
                >
                  Hero.tsx
                </button>
              </div>

              {/* Snippet Output */}
              <pre className="whitespace-pre overflow-x-auto relative z-10">
                {activeTab === "wireframe" ? (
                  <code className="block">
                    {highlightedWireframe.map((line, lineIdx) => (
                      <div
                        key={lineIdx}
                        className={`table-row transition-all duration-300`}
                      >
                        <span className="table-cell pr-4 text-slate-600 text-right w-6 select-none border-r border-slate-800/50 text-[10px]">
                          {lineIdx + 1}
                        </span>
                        <span className="table-cell pl-4">
                          {line.map((token, tokenIdx) => (
                            <span key={tokenIdx} className={getTokenStyle(token.type)}>
                              {token.text}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </code>
                ) : (
                  <code className="block">
                    {highlightedCode.map((line, lineIdx) => (
                      <div key={lineIdx} className="table-row">
                        <span className="table-cell pr-4 text-slate-600 text-right w-6 select-none border-r border-slate-800/50 text-[10px]">
                          {lineIdx + 1}
                        </span>
                        <span className="table-cell pl-4">
                          {line.length === 0 ? (
                            <span> </span>
                          ) : (
                            line.map((token, tokenIdx) => (
                              <span key={tokenIdx} className={getTokenStyle(token.type)}>
                                {token.text}
                              </span>
                            ))
                          )}
                        </span>
                      </div>
                    ))}
                  </code>
                )}
              </pre>
            </div>

            {/* Console Footer Control Button */}
            <div className="p-4.5 bg-[#0F162A] border-t-2 border-black flex items-center justify-between relative z-10">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                {activeTab === "wireframe" ? "CURRENT STAGE: FIGMA DESIGN" : "CURRENT STAGE: PRODUCTION APP"}
              </span>
              <div className="flex gap-2">
                {activeTab === "code" && !isCompiling ? (
                  <button
                    onClick={resetConsole}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 text-white font-mono text-xs font-black uppercase tracking-wider border border-black hover:bg-slate-700 active:translate-y-px transition-custom"
                  >
                    Reset Console
                  </button>
                ) : (
                  <button
                    onClick={handleCompileClick}
                    disabled={isCompiling}
                    className={`px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-widest border-2 border-black text-white transition-custom shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
                      isCompiling
                        ? "bg-slate-850 cursor-not-allowed text-slate-500"
                        : "bg-brand-blue hover:bg-brand-blue-hover active:translate-y-[1.5px]"
                    }`}
                  >
                    {isCompiling ? "COMPILING DESIGN TO CODE..." : "COMPILE DESIGN TO CODE"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
