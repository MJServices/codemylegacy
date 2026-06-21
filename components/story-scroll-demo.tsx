/* eslint-disable @next/next/no-img-element */
"use client";

import FlowArt, { FlowSection } from "@/components/ui/story-scroll";

export default function FlowArtDefaultDemo() {
  return (
    <FlowArt aria-label="Code My Legacy Portfolio Showcase">
      {/* SECTION 1: SeaYou Dating App (Light Pink, Orange, and Peach Theme) */}
      <FlowSection
        aria-label="SeaYou Dating App"
        style={{
          background:
            "linear-gradient(135deg, #FFF2F0 0%, #FFE6EF 50%, #FFDACE 100%)",
          color: "#1F120C",
        }}
      >
        {/* Top Meta */}
        <div className="flex flex-col gap-2 relative z-10 w-full">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-orange-600 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span>01 — Client Project // Delivered &amp; Live</span>
            </p>
            <span className="font-mono text-[9px] text-black/35 font-bold uppercase">
              [SYS-PRJ-001]
            </span>
          </div>
          <hr className="border-none border-t border-black/10 w-full" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center my-auto w-full relative z-10">
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-pink-500/10 border border-pink-400/30 px-3 py-1 rounded-full text-pink-600 self-start shadow-[0_4px_12px_rgba(236,72,153,0.06)]">
              Client Work // Anonymous Matchmaking App
            </span>
            <h1 className="font-display text-5xl md:text-7.5xl font-black uppercase tracking-tight text-black leading-[0.95]">
              SeaYou <br />
              <span className="text-[#FF4500] text-glow-orange">
                Dating App
              </span>
            </h1>
            <p className="font-sans text-base md:text-lg text-slate-800 font-light leading-relaxed max-w-xl">
              We built <span className="font-bold text-black">SeaYou</span> for
              our client — a unique social dating platform with a deeply
              anonymous, retro-romantic feel. Users write their messages and
              cast them off in virtual bottles. The serverless matching pipeline
              we engineered conducts compatibility routing to deliver the bottle
              directly to the most compatible user, facilitating authentic,
              pressure-free connections.
            </p>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mt-2">
              <div className="bg-white/70 border-2 border-black rounded-2xl p-4 flex flex-col justify-between shadow-[3px_3px_0px_0px_rgba(255,182,193,1)]">
                <span className="text-[10px] font-mono text-pink-600 font-bold uppercase tracking-wider">
                  // CORE IDEA
                </span>
                <span className="text-xs text-slate-850 mt-2 font-medium">
                  Anonymously cast messages into the sea like a classic bottle.
                </span>
              </div>
              <div className="bg-white/70 border-2 border-black rounded-2xl p-4 flex flex-col justify-between shadow-[3px_3px_0px_0px_rgba(255,127,80,1)]">
                <span className="text-[10px] font-mono text-orange-600 font-bold uppercase tracking-wider">
                  // COMPATIBLE ROUTING
                </span>
                <span className="text-xs text-slate-850 mt-2 font-medium">
                  Intelligent matching system handles routing directly to
                  partners.
                </span>
              </div>
            </div>

            {/* Playstore & Figma Buttons */}
            <div className="flex flex-wrap items-start sm:items-center gap-4 mt-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.seayou.mobile"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-[#FF4500] hover:bg-[#FF69B4] text-white font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2.5"
              >
                <svg
                  className="w-5 h-5 transition-transform group-hover:scale-110"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3 5.27v13.46c0 .82.68 1.48 1.49 1.48c.24 0 .48-.06.69-.17l11.66-6.73L5.18 5.44C4.97 5.33 4.73 5.27 4.49 5.27C3.68 5.27 3 5.93 3 6.75M18.84 10.9l-2.02-1.16l-3.32 3.32l3.32 3.32l2.02-1.16c.71-.41 1.16-1.16 1.16-1.99c0-.83-.45-1.58-1.16-1.99M4.49 3.01c-.81 0-1.49.66-1.49 1.48c0 .24.06.48.17.69l11.49 6.63L18.83 5.1L5.18 3.18C4.97 3.07 4.73 3.01 4.49 3.01M4.49 20.99c.24 0 .48-.06.69-.17l13.65-7.89l-4.17-6.72L3.17 19.82c.11.21.17.45.17.69c0 .82.68 1.48 1.49 1.48" />
                </svg>
                <span>Download on Google Play</span>
              </a>
              <a
                href="https://www.figma.com/design/a98jyZApWcImHSUwHcxluF/SeaYou?t=iAWLgJ3mL55zsmlm-0"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-white hover:bg-slate-50 text-black font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,105,180,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 128 192"
                  fill="none"
                >
                  <path d="M32 0h64v32a32 32 0 11-64 0V0z" fill="#F24E1E" />
                  <path d="M32 64h32v64H32a32 32 0 110-64z" fill="#A259FF" />
                  <path
                    d="M0 160a32 32 0 0132-32h32v32a32 32 0 01-64 0z"
                    fill="#0ACF83"
                  />
                  <path d="M64 64h32a32 32 0 110 64H64V64z" fill="#1ABC9C" />
                  <path d="M64 0h32a32 32 0 110 64H64V0z" fill="#FF7262" />
                </svg>
                <span>View Figma Design</span>
              </a>
              <div className="flex flex-col font-mono text-[9px] text-slate-600 uppercase tracking-widest leading-normal">
                <span>// LIVE AND OPERATIONAL</span>
                <span>// GOOGLE PLAY VERIFIED</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual App Mock / Logo Visual */}
          <div className="lg:col-span-5 flex justify-center relative w-full mt-6 lg:mt-0">
            {/* Ambient light rings behind phone simulator */}
            <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-pink-300/30 blur-[50px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full bg-orange-300/20 blur-[50px] pointer-events-none animate-pulse" />

            {/* Custom Neobrutalist Phone Shell in light peach/pink/orange theme */}
            <div className="w-[280px] h-[480px] rounded-[36px] border-4 border-black bg-white p-4 shadow-[12px_12px_0px_0px_rgba(255,69,0,0.12)] relative overflow-hidden flex flex-col justify-between items-center group/phone hover:scale-[1.02] transition-transform duration-300 select-none">
              <div className="absolute inset-0 noise-overlay opacity-5 pointer-events-none" />
              <div className="absolute inset-0 bg-dot-pattern opacity-15 pointer-events-none" />

              {/* Status bar */}
              <div className="w-full flex items-center justify-between px-3 text-[9px] font-mono text-pink-600/80 mt-1">
                <span>08:14 // SEA_NET</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
                  <span className="font-bold text-orange-600">
                    LIVE MATCHING
                  </span>
                </span>
              </div>

              {/* Logo Frame */}
              <div className="flex-1 flex flex-col items-center justify-center gap-6 relative z-10 w-full">
                <div className="relative w-36 h-36 rounded-[32px] border-2 border-black bg-white shadow-[6px_6px_0px_0px_rgba(255,182,193,0.4)] overflow-hidden flex items-center justify-center p-2.5 group-hover/phone:rotate-3 transition-transform duration-300">
                  <img
                    src="/assets/images/seayou_logo.png"
                    alt="SeaYou dating app logo"
                    className="w-full h-full object-contain rounded-2xl"
                  />
                </div>

                {/* Floating interface simulation */}
                <div className="bg-white/95 border-2 border-black rounded-2xl px-4 py-3 text-center max-w-[210px] shadow-[4px_4px_0px_0px_rgba(255,182,193,0.5)]">
                  <p className="font-mono text-[9.5px] text-pink-600 uppercase font-black tracking-widest animate-pulse">
                    // CASTING BOTTLE...
                  </p>

                  {/* Stylized bottle vector inside app simulator */}
                  <div className="flex justify-center my-2">
                    <svg
                      className="w-9 h-9 text-orange-500"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      {/* Bottle Outline */}
                      <path d="M10 2h4v4h-4zM9 6h6a2 2 0 012 2v10a4 4 0 01-4 4h-2a4 4 0 01-4-4V8a2 2 0 012-2z" />
                      {/* Fluid wave inside bottle */}
                      <path
                        d="M7 14c1.5-0.8 2.5 0.8 4 0s2.5-0.8 4 0v4a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4z"
                        fill="#FFB6C1"
                        fillOpacity="0.7"
                      />
                      {/* Little message inside */}
                      <path
                        d="M11 11h2v3h-2z"
                        fill="#FFE4B5"
                        stroke="#D2691E"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  <p className="font-sans text-[10px] text-slate-700 font-light leading-tight">
                    Searching matching ocean nodes
                  </p>
                </div>
              </div>

              {/* Phone Footer */}
              <div className="w-16 h-1.5 bg-black/10 rounded-full mb-1" />
            </div>
          </div>
        </div>

        {/* Bottom Specs */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-black/10 pt-4 text-[10px] font-mono text-slate-600 gap-4 mt-auto w-full relative z-10">
          <span>PIPELINE: SERVERLESS MATCHMAKING ENGINE</span>
          <span className="text-orange-600 font-bold uppercase tracking-wider">
            ▲ ACTIVE &amp; RUNNING IN PRODUCTION
          </span>
        </div>
      </FlowSection>

      {/* SECTION 2: Fuel Direct (Crisp White, Safety Orange, and Tech Blue Theme) */}
      <FlowSection
        aria-label="Fuel Direct Delivery Platform"
        style={{
          background:
            "linear-gradient(135deg, #FAFAFC 0%, #F4F4F6 60%, #E9F2FF 100%)",
          color: "#111827",
        }}
      >
        {/* Dynamic Mechanical Background Grid & Safety Accents */}
        <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[45%] h-full bg-linear-to-l from-orange-500/5 to-transparent pointer-events-none" />

        {/* Top Meta */}
        <div className="flex flex-col gap-2 relative z-10 w-full">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-[#FF5722] flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF5722] rotate-45 animate-pulse" />
              <span>02 — Client Project // Private Beta</span>
            </p>
            <span className="font-mono text-[9px] text-black/35 font-bold uppercase">
              [SYS-PRJ-002]
            </span>
          </div>
          <hr className="border-none border-t border-black/10 w-full" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center my-auto w-full relative z-10">
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="font-mono text-[10px] font-black uppercase tracking-widest bg-orange-500/10 border border-orange-400/30 px-3 py-1 rounded-lg text-orange-700 self-start">
              Client Work // On-Demand Fuel Delivery App
            </span>
            <h2 className="font-display text-5xl md:text-7.5xl font-black uppercase tracking-tight text-black leading-[0.95]">
              Fuel <br />
              <span className="text-[#FF5722] text-glow-orange">Direct</span>
            </h2>
            <p className="font-sans text-base md:text-lg text-slate-800 font-light leading-relaxed max-w-xl">
              We built <span className="font-bold text-black">Fuel Direct</span>{" "}
              end-to-end for our client — a highly complex, dual-application
              fuel delivery network that dispatches refueling directly to users'
              parked vehicles. The platform features dual architecture
              comprising a customer-facing portal and a dedicated driver routing
              hub, with multi-tier membership capabilities.
            </p>

            {/* Platform Capabilities / Membership Box */}
            <div className="bg-white border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black max-w-xl">
              <span className="text-[10px] font-mono text-[#FF5722] font-black uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722]" />
                <span>Dual App Architecture &amp; Membership tiers</span>
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 pt-3 border-t border-black/5">
                <div className="border-b md:border-b-0 md:border-r border-slate-200 pb-3 md:pb-0 md:pr-4 text-left">
                  <span className="text-[11px] font-black text-orange-600 uppercase flex items-center gap-1">
                    ★ Premium Tier Modes
                  </span>
                  <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                    Unlocks multi-vehicle fleet profiles, priority dispatch
                    refuelling, lower delivery charges, and automated scheduled
                    top-offs.
                  </p>
                </div>
                <div className="md:pl-4 text-left">
                  <span className="text-[11px] font-black text-[#2563EB] uppercase">
                    👥 Driver &amp; Client Ecosystem
                  </span>
                  <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                    Client App tracks volume and tank placement. Driver App
                    handles active route queuing, delivery mapping, and safety
                    verification.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp APK & Figma Buttons */}
            <div className="flex flex-wrap items-start sm:items-center gap-4 mt-3">
              <a
                href="https://wa.me/12692078632?text=Hi!%20I%2520would%2520like%2520to%2520see%2520the%2520APK%2520for%2520Fuel%2520Direct."
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-[#2563EB] hover:bg-[#FF5722] text-white font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2.5"
              >
                {/* Sleek WhatsApp icon */}
                <svg
                  className="w-5 h-5 fill-current transition-transform group-hover:scale-115"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.503 0 9.98-4.48 9.983-9.986.002-2.67-1.035-5.18-2.916-7.063C16.457 1.673 13.95 .632 11.285.632c-5.502 0-9.982 4.48-9.985 9.987-.001 2.06.536 3.939 1.554 5.703L1.87 20.345l4.777-1.191zm11.758-5.321c-.328-.164-1.94-.959-2.241-1.07-.3-.11-.52-.165-.74.165-.22.33-.85 1.07-1.04 1.29-.19.22-.38.24-.71.075-.327-.164-1.385-.511-2.637-1.63-1-.89-1.674-1.99-1.87-2.32-.19-.33-.02-.508.14-.672.15-.145.328-.38.49-.57.165-.19.22-.33.33-.55.11-.22.05-.41-.02-.575-.07-.165-.74-1.785-1.01-2.44-.27-.648-.54-.56-.74-.57h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.127-1.15 2.748 0 1.62 1.18 3.19 1.34 3.41.165.22 2.322 3.546 5.625 4.97 1.066.46 1.899.73 2.548.938.8.25 1.53.22 2.106.13.64-.1 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.13-.3-.22-.63-.38z" />
                </svg>
                <span>Request APK via WhatsApp</span>
              </a>
              <a
                href="https://www.figma.com/design/CHWUObYClAqKTKeB5oXYrT/fuel?node-id=0-1&p=f&t=fORpLhvnTL4Enpga-0"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-white hover:bg-slate-50 text-black font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,87,34,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 128 192"
                  fill="none"
                >
                  <path d="M32 0h64v32a32 32 0 11-64 0V0z" fill="#F24E1E" />
                  <path d="M32 64h32v64H32a32 32 0 110-64z" fill="#A259FF" />
                  <path
                    d="M0 160a32 32 0 0132-32h32v32a32 32 0 01-64 0z"
                    fill="#0ACF83"
                  />
                  <path d="M64 64h32a32 32 0 110 64H64V64z" fill="#1ABC9C" />
                  <path d="M64 0h32a32 32 0 110 64H64V0z" fill="#FF7262" />
                </svg>
                <span>View Figma Design</span>
              </a>
              <div className="flex flex-col font-mono text-[9px] text-slate-500 uppercase tracking-widest leading-normal text-left">
                <span>// PRIVATE BETA PHASE</span>
                <span>// CONNECTED WITH US: +1 (269) 207-8632</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Dual-App Mockup (Angular, High Contrast Layout) */}
          <div className="lg:col-span-5 flex justify-center items-center relative w-full h-[480px] mt-8 lg:mt-0 select-none">
            {/* Ambient glows */}
            <div className="absolute right-1/4 top-1/4 w-48 h-48 rounded-full bg-[#FF5722]/8 blur-[55px] pointer-events-none" />
            <div className="absolute left-1/4 bottom-1/4 w-48 h-48 rounded-full bg-[#2563EB]/8 blur-[55px] pointer-events-none" />

            {/* ─── App 1: DRIVER HUB (background, dark industrial) ─── */}
            <div className="absolute right-[2%] top-[6%] w-[185px] h-[350px] rounded-[28px] border-[3px] border-black bg-[#07090F] p-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between items-center group/driver hover:-translate-y-2 transition-transform duration-300 z-0">
              {/* Status bar */}
              <div className="w-full flex items-center justify-between text-[7.5px] font-mono font-bold">
                <span className="text-[#2563EB]">DRIVER HUB</span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE
                </span>
              </div>

              {/* Map window */}
              <div className="flex-1 w-full my-2 border border-white/5 bg-[#050709] rounded-xl relative overflow-hidden flex flex-col p-2 justify-between">
                <div className="absolute inset-0 bg-dot-pattern opacity-15" />
                <span className="text-[7.5px] font-mono text-slate-600 self-start">
                  // EN-ROUTE TO TARGET
                </span>

                <div className="flex-1 w-full flex items-center justify-center relative">
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 100 100"
                    fill="none"
                  >
                    {/* Grid */}
                    <line
                      x1="10"
                      y1="20"
                      x2="90"
                      y2="20"
                      stroke="#1e293b"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <line
                      x1="20"
                      y1="10"
                      x2="20"
                      y2="90"
                      stroke="#1e293b"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <line
                      x1="10"
                      y1="70"
                      x2="90"
                      y2="70"
                      stroke="#1e293b"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <line
                      x1="75"
                      y1="10"
                      x2="75"
                      y2="90"
                      stroke="#1e293b"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    {/* Route */}
                    <path
                      d="M 20 80 Q 20 20 75 20"
                      stroke="#FF5722"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="5 3"
                    />
                    {/* Nodes */}
                    <circle
                      cx="20"
                      cy="80"
                      r="5"
                      fill="#2563EB"
                      stroke="#fff"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="75"
                      cy="20"
                      r="5"
                      fill="#FF5722"
                      stroke="#fff"
                      strokeWidth="1.5"
                    />
                    {/* Driver dot in motion */}
                    <circle
                      cx="35"
                      cy="57"
                      r="3"
                      fill="#fff"
                      stroke="#FF5722"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span className="absolute top-[24%] left-[20%] bg-white text-black font-mono text-[6px] border border-black px-1 py-0.5 rounded shadow-[1px_1px_0px_rgba(0,0,0,1)] uppercase font-black">
                    Delivery point
                  </span>
                </div>

                <div className="bg-[#111726] border border-[#FF5722]/30 rounded-lg p-1.5 text-left text-[7.5px] font-mono text-slate-300">
                  <p className="text-orange-500 font-bold uppercase tracking-wider">
                    // ACTIVE TARGET
                  </p>
                  <p className="text-white font-bold">Ford Mustang GT</p>
                  <p>FUEL: 50L Octane 98</p>
                </div>
              </div>

              <div className="w-12 h-1 bg-white/20 rounded-full" />
            </div>

            {/* ─── App 2: CLIENT ORDERING APP (foreground, crisp white/orange product feel) ─── */}
            <div className="absolute left-[2%] bottom-[3%] w-[190px] h-[360px] rounded-[28px] border-[3px] border-black bg-white p-3 shadow-[10px_10px_0px_0px_rgba(255,87,34,0.35)] flex flex-col justify-between items-center group/client hover:-translate-y-2 transition-transform duration-300 z-10">
              {/* Status bar */}
              <div className="w-full flex items-center justify-between text-[7.5px] font-mono font-black">
                <span className="text-slate-500">FUEL DIRECT</span>
                <span className="text-[#FF5722] uppercase">PREMIUM ★</span>
              </div>

              {/* Logo splash + app identity */}
              <div className="w-full flex flex-col items-center gap-1.5 py-3 border-b border-slate-100">
                <div className="w-16 h-16 rounded-[18px] border-2 border-black bg-white shadow-[3px_3px_0px_0px_rgba(255,87,34,0.3)] overflow-hidden flex items-center justify-center p-1 group-hover/client:rotate-3 transition-transform duration-300">
                  <img
                    src="/assets/images/fueldirect_logo.png"
                    alt="Fuel Direct app logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-display text-[11px] font-black text-black uppercase tracking-wider leading-none">
                  Fuel Direct
                </span>
                <span className="font-mono text-[7px] text-[#FF5722] font-bold uppercase tracking-widest">
                  On-Demand Refuelling
                </span>
              </div>

              {/* Order UI */}
              <div className="flex-1 w-full pt-2 flex flex-col justify-between text-left gap-2">
                <span className="text-[7.5px] font-mono text-[#FF5722] font-black tracking-wider">
                  // ACTIVE VEHICLE
                </span>

                {/* Vehicle profile */}
                <div className="border-2 border-black rounded-xl p-2 bg-[#FFF8F6] flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <div className="w-7 h-7 rounded-lg bg-[#FF5722]/10 flex items-center justify-center border border-black shrink-0">
                    <svg
                      className="w-4 h-4 text-[#FF5722]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.847-13.485c-.04-.645-.6-1.141-1.248-1.141H4.897c-.648 0-1.208.496-1.248 1.141L2.802 17.626c-.04.62.469 1.124 1.09 1.124H5.25M6 14.25h12m0 0L16.5 7.5h-9L6 14.25m12 0H6"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-black leading-none">
                      Ford Mustang GT
                    </span>
                    <span className="text-[6.5px] font-mono text-slate-500 mt-0.5">
                      PLATE: 8A-901B
                    </span>
                  </div>
                </div>

                {/* Fuel quantity */}
                <div className="border border-slate-200 bg-white rounded-lg p-1.5 flex justify-between items-center text-[8px] font-mono">
                  <span className="font-bold text-slate-700">Quantity:</span>
                  <span className="text-[#FF5722] font-black">50 L</span>
                </div>

                {/* CTA */}
                <div className="w-full bg-[#FF5722] text-white font-sans text-[8.5px] font-black uppercase text-center border-2 border-black p-2 rounded-xl shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,1)] tracking-widest">
                  ORDER REFILL NOW
                </div>
              </div>

              <div className="w-12 h-1 bg-black/10 rounded-full mt-1" />
            </div>
          </div>
        </div>

        {/* Bottom Specs */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-black/10 pt-4 text-[10px] font-mono text-slate-600 gap-4 mt-auto w-full relative z-10">
          <span>PIPELINE: ON-DEMAND ROUTE OPTIMIZATION NODE</span>
          <span className="text-[#FF5722] font-bold uppercase tracking-wider">
            STATUS: STABLE PRIVATE APK BETA
          </span>
        </div>
      </FlowSection>

      {/* SECTION 3: PCS (Powder Coating Solution) */}
      <FlowSection
        aria-label="PCS Powder Coating Solution"
        style={{
          background:
            "linear-gradient(135deg, #0B132B 0%, #1C2541 50%, #1E3A8A 100%)",
          color: "#FFFFFF",
        }}
      >
        {/* Top Meta */}
        <div className="flex flex-col gap-2 relative z-10 w-full">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-blue-400 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
              <span>03 — Client Project // Production Live</span>
            </p>
            <span className="font-mono text-[9px] text-white/35 font-bold uppercase">
              [SYS-PRJ-003]
            </span>
          </div>
          <hr className="border-none border-t border-white/10 w-full" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center my-auto w-full relative z-10">
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-blue-500/10 border border-blue-400/30 px-3 py-1 rounded-full text-blue-300 self-start shadow-[0_4px_12px_rgba(59,130,246,0.1)]">
              Client Work // Industrial Process Automation
            </span>
            <h2 className="font-display text-5xl md:text-7.5xl font-black uppercase tracking-tight text-white leading-[0.95]">
              PCS <br />
              <span className="text-blue-400 text-glow-blue">
                Powder Coating
              </span>
            </h2>
            <p className="font-sans text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-xl">
              We built{" "}
              <span className="font-bold text-white">
                PCS (Powder Coating Solution)
              </span>{" "}
              for our client to automate and track quality control and paperwork
              in the industrial oil pipe powder coating sector. The application
              provides end-to-end tracking of pipe blast profiles, curing oven
              temperatures, and coating thickness, digitizing the compliance
              paperwork completely.
            </p>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mt-2">
              <div className="bg-slate-900/60 border-2 border-white/20 rounded-2xl p-4 flex flex-col justify-between shadow-[3px_3px_0px_0px_rgba(59,130,246,1)]">
                <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-wider">
                  // QC & PIPE TRACKING
                </span>
                <span className="text-xs text-slate-300 mt-2 font-medium">
                  Digital tracking of pipe thickness, blast profile, and cure
                  logs.
                </span>
              </div>
              <div className="bg-slate-900/60 border-2 border-white/20 rounded-2xl p-4 flex flex-col justify-between shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]">
                <span className="text-[10px] font-mono text-white font-bold uppercase tracking-wider">
                  // PAPERWORK AUTOMATION
                </span>
                <span className="text-xs text-slate-300 mt-2 font-medium">
                  Auto-generate PDF inspection reports and client sign-off
                  sheets.
                </span>
              </div>
            </div>

            {/* Direct WhatsApp APK & Figma Buttons */}
            <div className="flex flex-wrap items-start sm:items-center gap-4 mt-3">
              <a
                href="https://wa.me/12692078632?text=Hi!%20I%20would%20like%20to%20see%20the%20APK/demo%20for%20PCS%20Powder%20Coating%20Solution."
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-white hover:bg-blue-600 hover:text-white text-black font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2.5"
              >
                <svg
                  className="w-5 h-5 fill-current transition-transform group-hover:scale-115"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.503 0 9.98-4.48 9.983-9.986.002-2.67-1.035-5.18-2.916-7.063C16.457 1.673 13.95 .632 11.285.632c-5.502 0-9.982 4.48-9.985 9.987-.001 2.06.536 3.939 1.554 5.703L1.87 20.345l4.777-1.191zm11.758-5.321c-.328-.164-1.94-.959-2.241-1.07-.3-.11-.52-.165-.74.165-.22.33-.85 1.07-1.04 1.29-.19.22-.38.24-.71.075-.327-.164-1.385-.511-2.637-1.63-1-.89-1.674-1.99-1.87-2.32-.19-.33-.02-.508.14-.672.15-.145.328-.38.49-.57.165-.19.22-.33.33-.55.11-.22.05-.41-.02-.575-.07-.165-.74-1.785-1.01-2.44-.27-.648-.54-.56-.74-.57h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.127-1.15 2.748 0 1.62 1.18 3.19 1.34 3.41.165.22 2.322 3.546 5.625 4.97 1.066.46 1.899.73 2.548.938.8.25 1.53.22 2.106.13.64-.1 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.13-.3-.22-.63-.38z" />
                </svg>
                <span>Request APK / Demo via WhatsApp</span>
              </a>
              <a
                href="https://www.figma.com/design/RaCV4H6Tr1fZsjMFOVDXcq/Untitled?node-id=0-1&p=f&t=Rcnq0nG6PL4ZCCm3-0"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-white hover:bg-slate-100 text-black font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 128 192"
                  fill="none"
                >
                  <path d="M32 0h64v32a32 32 0 11-64 0V0z" fill="#F24E1E" />
                  <path d="M32 64h32v64H32a32 32 0 110-64z" fill="#A259FF" />
                  <path
                    d="M0 160a32 32 0 0132-32h32v32a32 32 0 01-64 0z"
                    fill="#0ACF83"
                  />
                  <path d="M64 64h32a32 32 0 110 64H64V64z" fill="#1ABC9C" />
                  <path d="M64 0h32a32 32 0 110 64H64V0z" fill="#FF7262" />
                </svg>
                <span>View Figma Design</span>
              </a>
              <div className="flex flex-col font-mono text-[9px] text-slate-400 uppercase tracking-widest leading-normal text-left">
                <span>// PRIVATE BETA PHASE</span>
                <span>// CONTACT US: +1 (269) 207-8632</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Tablet Dashboard */}
          <div className="lg:col-span-5 flex justify-center relative w-full mt-6 lg:mt-0">
            {/* Ambient light rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-blue-500/10 blur-[60px] pointer-events-none animate-pulse" />

            {/* Tablet Mockup */}
            <div className="w-[360px] md:w-[400px] h-[260px] rounded-3xl border-[3px] border-black bg-slate-950 p-3 shadow-[8px_8px_0px_0px_rgba(59,130,246,0.3)] relative overflow-hidden flex flex-col group/tablet hover:scale-[1.02] transition-transform duration-300 select-none">
              <div className="absolute inset-0 noise-overlay opacity-5 pointer-events-none" />

              {/* Top status bar */}
              <div className="w-full flex items-center justify-between pb-1.5 border-b border-white/10 text-[8px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span>PCS CLOUD PLATFORM V2.4</span>
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>

              {/* Dashboard Grid */}
              <div className="flex-1 w-full grid grid-cols-12 gap-2.5 pt-2.5 overflow-hidden">
                {/* Sidebar */}
                <div className="col-span-4 flex flex-col justify-between border-r border-white/10 pr-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="w-14 h-14 rounded-2xl border-2 border-black bg-white p-1 shadow-[3px_3px_0px_0px_rgba(59,130,246,1)] overflow-hidden flex items-center justify-center self-start">
                      <img
                        src="/assets/images/PCS_logo.png"
                        alt="PCS Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="font-display text-[9px] text-white font-black uppercase tracking-wider mt-1">
                      PCS QC
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 text-[7px] font-mono text-slate-400">
                    <span className="text-white font-bold bg-blue-600/30 px-1 py-0.5 rounded border border-blue-500/20">
                      // DASHBOARD
                    </span>
                    <span className="px-1 py-0.5">BATCH QUEUE</span>
                    <span className="px-1 py-0.5">QC REPORTS</span>
                  </div>
                </div>

                {/* Main Area */}
                <div className="col-span-8 flex flex-col justify-between text-left">
                  <span className="text-[7.5px] font-mono text-blue-400 font-bold tracking-widest uppercase">
                    // LIVE QC MONITOR
                  </span>

                  {/* Stats / Parameters Grid */}
                  <div className="grid grid-cols-2 gap-2 my-1.5">
                    <div className="bg-slate-900/80 border border-white/10 rounded-lg p-1.5 flex flex-col">
                      <span className="text-[6.5px] font-mono text-slate-400 uppercase">
                        Blast Profile
                      </span>
                      <span className="text-[10px] font-bold text-white mt-0.5">
                        74.8 µm
                      </span>
                      <span className="text-[5.5px] font-mono text-emerald-400 mt-0.5">
                        ✔ PASS
                      </span>
                    </div>
                    <div className="bg-slate-900/80 border border-white/10 rounded-lg p-1.5 flex flex-col">
                      <span className="text-[6.5px] font-mono text-slate-400 uppercase">
                        Cure Temp
                      </span>
                      <span className="text-[10px] font-bold text-white mt-0.5">
                        232.4°C
                      </span>
                      <span className="text-[5.5px] font-mono text-emerald-400 mt-0.5">
                        ✔ STABLE
                      </span>
                    </div>
                  </div>

                  {/* Active Batch Card */}
                  <div className="border border-white/10 rounded-lg p-2 bg-[#12192C] flex items-center justify-between shadow-[2px_2px_0px_0px_rgba(59,130,246,0.3)]">
                    <div className="flex flex-col">
                      <span className="text-[6.5px] font-mono text-blue-400 uppercase">
                        // ACTIVE BATCH
                      </span>
                      <span className="text-[9px] font-black text-white mt-0.5 leading-none">
                        Pipe Job #802A
                      </span>
                      <span className="text-[6.5px] font-mono text-slate-400 mt-1">
                        DFT: 450-520 µm
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="text-[6.5px] font-mono text-slate-400">
                        Inspected
                      </span>
                      <span className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[6.5px] font-mono px-1 rounded uppercase font-bold">
                        100% OK
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer info inside tablet */}
              <div className="w-full border-t border-white/10 pt-1.5 mt-2 flex items-center justify-between text-[7px] font-mono text-slate-500">
                <span>BATCH REPORT GENERATOR ACTIVE</span>
                <span>VERIFIED ISO 9001</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Specs */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-4 text-[10px] font-mono text-slate-400 gap-4 mt-auto w-full relative z-10">
          <span>PIPELINE: QUALITY CONTROL &amp; PIPELAY INSPECTION ENGINE</span>
          <span className="text-blue-400 font-bold uppercase tracking-wider">
            STATUS: DEPLOYED &amp; OPERATIONAL IN PIPELINE SECTOR
          </span>
        </div>
      </FlowSection>

      {/* SECTION 4: Benco Direct (Accessibility & Logistics Scanner) */}
      <FlowSection
        aria-label="Benco Direct Contract Scanner"
        style={{
          background:
            "linear-gradient(135deg, #0A0F1D 0%, #0D241C 50%, #064E3B 100%)",
          color: "#FFFFFF",
        }}
      >
        {/* Top Meta */}
        <div className="flex flex-col gap-2 relative z-10 w-full">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-emerald-400 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span>04 — Client Project // Production Live</span>
            </p>
            <span className="font-mono text-[9px] text-white/35 font-bold uppercase">
              [SYS-PRJ-004]
            </span>
          </div>
          <hr className="border-none border-t border-white/10 w-full" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center my-auto w-full relative z-10">
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-400/30 px-3 py-1 rounded-full text-emerald-300 self-start shadow-[0_4px_12px_rgba(16,185,129,0.1)]">
              Client Work // High-Legibility Document Scanner
            </span>
            <h2 className="font-display text-5xl md:text-7.5xl font-black uppercase tracking-tight text-white leading-[0.95]">
              Benco <br />
              <span className="text-emerald-400 text-glow-green">Direct</span>
            </h2>
            <p className="font-sans text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-xl">
              We built{" "}
              <span className="font-bold text-white">Benco Direct</span> for our
              client to simplify and digitize the loading contract workflow for
              truck drivers, many of whom are senior operators. Instead of
              forcing drivers to navigate tiny fonts and complex portals, the
              app lets them photograph their assigned loading sheet. It
              instantly sharpens the contract automatically and delivers it
              straight to the dispatch office email.
            </p>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mt-2">
              <div className="bg-slate-900/65 border-2 border-emerald-500/30 rounded-2xl p-4 flex flex-col justify-between shadow-[3px_3px_0px_0px_rgba(16,185,129,1)]">
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                  // ACCESSIBLE DESIGN
                </span>
                <span className="text-xs text-slate-300 mt-2 font-medium">
                  Extra-large high-contrast UI and simple 1-tap operation for
                  senior drivers.
                </span>
              </div>
              <div className="bg-slate-900/65 border-2 border-white/20 rounded-2xl p-4 flex flex-col justify-between shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]">
                <span className="text-[10px] font-mono text-white font-bold uppercase tracking-wider">
                  // AUTO-SHARPEN PIPELINE
                </span>
                <span className="text-xs text-slate-300 mt-2 font-medium">
                  Proprietary image processing automatically crops, de-warps,
                  and clarifies contracts.
                </span>
              </div>
            </div>

            {/* Direct WhatsApp APK & Figma Buttons */}
            <div className="flex flex-wrap items-start sm:items-center gap-4 mt-3">
              <a
                href="https://wa.me/12692078632?text=Hi!%20I%20would%20like%20to%20see%20the%20APK/demo%20for%20Benco%20Direct."
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-emerald-500 hover:bg-white hover:text-black text-white font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2.5"
              >
                <svg
                  className="w-5 h-5 fill-current transition-transform group-hover:scale-115"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.503 0 9.98-4.48 9.983-9.986.002-2.67-1.035-5.18-2.916-7.063C16.457 1.673 13.95 .632 11.285.632c-5.502 0-9.982 4.48-9.985 9.987-.001 2.06.536 3.939 1.554 5.703L1.87 20.345l4.777-1.191zm11.758-5.321c-.328-.164-1.94-.959-2.241-1.07-.3-.11-.52-.165-.74.165-.22.33-.85 1.07-1.04 1.29-.19.22-.38.24-.71.075-.327-.164-1.385-.511-2.637-1.63-1-.89-1.674-1.99-1.87-2.32-.19-.33-.02-.508.14-.672.15-.145.328-.38.49-.57.165-.19.22-.33.33-.55.11-.22.05-.41-.02-.575-.07-.165-.74-1.785-1.01-2.44-.27-.648-.54-.56-.74-.57h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.127-1.15 2.748 0 1.62 1.18 3.19 1.34 3.41.165.22 2.322 3.546 5.625 4.97 1.066.46 1.899.73 2.548.938.8.25 1.53.22 2.106.13.64-.1 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.13-.3-.22-.63-.38z" />
                </svg>
                <span>Request APK via WhatsApp</span>
              </a>
              <a
                href="https://www.figma.com/design/Sl5uml58X8rEfrg6fXpYJv/BENCODIRECT?node-id=0-1&p=f&t=bqkJMaX5ubqGOBzT-0"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-4.5 rounded-2xl bg-white hover:bg-slate-100 text-black font-sans text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(16,185,129,1)] transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] text-center flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 128 192"
                  fill="none"
                >
                  <path d="M32 0h64v32a32 32 0 11-64 0V0z" fill="#F24E1E" />
                  <path d="M32 64h32v64H32a32 32 0 110-64z" fill="#A259FF" />
                  <path
                    d="M0 160a32 32 0 0132-32h32v32a32 32 0 01-64 0z"
                    fill="#0ACF83"
                  />
                  <path d="M64 64h32a32 32 0 110 64H64V64z" fill="#1ABC9C" />
                  <path d="M64 0h32a32 32 0 110 64H64V0z" fill="#FF7262" />
                </svg>
                <span>View Figma Design</span>
              </a>
              <div className="flex flex-col font-mono text-[9px] text-slate-400 uppercase tracking-widest leading-normal text-left">
                <span>// PRIVATE DISTRIBUTION ONLY</span>
                <span>// ASSISTED SETUP: +1 (269) 207-8632</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual App Mockup */}
          <div className="lg:col-span-5 flex justify-center relative w-full mt-6 lg:mt-0">
            {/* Ambient glow */}
            <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-emerald-500/10 blur-[50px] pointer-events-none animate-pulse" />

            {/* Phone simulator */}
            <div className="w-[280px] h-[480px] rounded-[36px] border-4 border-black bg-slate-950 p-4 shadow-[12px_12px_0px_0px_rgba(16,185,129,0.15)] relative overflow-hidden flex flex-col justify-between items-center group/phone hover:scale-[1.02] transition-transform duration-300 select-none">
              <div className="absolute inset-0 noise-overlay opacity-5 pointer-events-none" />
              <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

              {/* Status bar */}
              <div className="w-full flex items-center justify-between px-3 text-[9px] font-mono text-emerald-400/80 mt-1">
                <span>09:41 // BENCO_SEC</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-bold">CAMERA READY</span>
                </span>
              </div>

              {/* Viewfinder & Capture Interface */}
              <div className="flex-1 w-full flex flex-col items-center justify-center gap-4 relative z-10 mt-3">
                {/* Logo Frame */}
                <div className="w-14 h-14 rounded-2xl border-2 border-black bg-white shadow-[3px_3px_0px_0px_rgba(16,185,129,0.3)] overflow-hidden flex items-center justify-center p-1 relative z-20">
                  <img
                    src="/assets/images/benCodirect_logo.png"
                    alt="BencoDirect app logo"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Document Viewfinder Simulator */}
                <div className="w-full h-[240px] border-2 border-dashed border-slate-700 rounded-2xl relative overflow-hidden bg-slate-900 flex flex-col justify-between p-3.5 shadow-inner">
                  {/* Viewfinder corners */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />

                  {/* Scanning beam */}
                  <div className="absolute left-0 right-0 h-0.5 bg-emerald-400 opacity-60 shadow-[0_0_8px_#10B981] top-1/3 animate-bounce" />

                  {/* Document sheet representation */}
                  <div className="flex-1 border border-white/10 bg-slate-950/90 rounded-lg p-2.5 flex flex-col justify-between relative z-10">
                    <span className="text-[6.5px] font-mono text-slate-500 uppercase tracking-wider">
                      // CONTRACT_SHEET_PAGE_1
                    </span>

                    {/* Lines representing readable high-contrast contract text */}
                    <div className="space-y-1.5 my-2">
                      <div className="h-1 bg-white rounded-full w-4/5" />
                      <div className="h-1 bg-white rounded-full w-full" />
                      <div className="h-1 bg-white rounded-full w-2/3" />
                      <div className="h-1.5 bg-emerald-500/20 rounded w-full flex items-center px-1">
                        <div className="h-0.5 bg-emerald-400 rounded-full w-1/2" />
                      </div>
                    </div>

                    {/* Status info inside scanner view */}
                    <div className="flex items-center justify-between text-[6.5px] font-mono text-slate-400 border-t border-white/5 pt-1.5 mt-auto">
                      <span className="text-emerald-400 font-bold">
                        ✔ AUTO-SHARPENED
                      </span>
                      <span>ISO 1200</span>
                    </div>
                  </div>
                </div>

                {/* Large simplified action button */}
                <div className="w-full bg-emerald-500 text-white font-sans text-[10px] font-black uppercase text-center border-2 border-black py-2.5 px-4 rounded-2xl shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] tracking-widest flex items-center justify-center gap-1.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1.5px_1.5px_0px_rgba(255,255,255,1)] transition-all">
                  <svg
                    className="w-3.5 h-3.5 fill-none stroke-current"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5h10.5a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0017.25 4.5H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                  <span>SEND TO OFFICE EMAIL</span>
                </div>
              </div>

              {/* Phone Footer */}
              <div className="w-16 h-1.5 bg-white/10 rounded-full mb-1" />
            </div>
          </div>
        </div>

        {/* Bottom Specs */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-4 text-[10px] font-mono text-slate-400 gap-4 mt-auto w-full relative z-10">
          <span>CAPTURE ENGINE: AUTO-DEWARPING &amp; SHARPENING NODE</span>
          <span className="text-emerald-400 font-bold uppercase tracking-wider">
            ROUTING: AUTOMATED OFFICE EMAIL FORWARDER
          </span>
        </div>
      </FlowSection>

      {/* SECTION 5: Let's Build Together CTA */}
      <FlowSection
        aria-label="Start Your Project"
        style={{
          background:
            "linear-gradient(135deg, #0D0D14 0%, #111827 60%, #0F1A2E 100%)",
          color: "#fff",
        }}
      >
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-orange/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-blue/5 blur-[100px] pointer-events-none" />

        {/* Top Meta */}
        <div className="flex flex-col gap-2 relative z-10 w-full">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-brand-orange flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              <span>
                05 — Let&apos;s Build Together // Your Project is Next
              </span>
            </p>
            <span className="font-mono text-[9px] text-white/35 font-bold uppercase">
              [SYS-CTA-005]
            </span>
          </div>
          <hr className="border-none border-t border-white/10 w-full" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center my-auto w-full relative z-10">
          {/* Left Column: Copy */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-brand-orange/10 border border-brand-orange/25 px-3 py-1 rounded-full text-brand-orange self-start">
              Web &amp; Mobile App Development Agency
            </span>
            <h2 className="font-display text-5xl md:text-7.5xl font-black uppercase tracking-tight text-white leading-[0.95]">
              Have a <br />
              <span className="text-brand-orange text-glow-orange">
                Project Idea?
              </span>
            </h2>
            <p className="font-sans text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-xl">
              From a concept on a napkin to a fully shipped product on the App
              Store — we design and develop web and mobile applications that
              your users will love. Let&apos;s talk about what you want to
              build.
            </p>

            {/* Stat Pills */}
            <div className="flex flex-wrap gap-3 mt-1">
              {[
                { value: "4+", label: "Apps Shipped" },
                { value: "100%", label: "Client Satisfaction" },
                { value: "iOS & Android", label: "Cross-Platform" },
                { value: "Web & Mobile", label: "Full Stack" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 flex flex-col text-left"
                >
                  <span className="text-white font-black text-sm font-display">
                    {stat.value}
                  </span>
                  <span className="text-slate-400 font-mono text-[9px] uppercase tracking-widest">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-2">
              {/* WhatsApp */}
              <a
                href="https://wa.me/12692078632?text=Hi!%20I%20have%20a%20project%20idea%20I%20would%20like%20to%20discuss%20with%20you."
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBD5B] text-white font-sans text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all duration-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2.5"
              >
                <svg
                  className="w-5 h-5 fill-current shrink-0"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.503 0 9.98-4.48 9.983-9.986.002-2.67-1.035-5.18-2.916-7.063C16.457 1.673 13.95 .632 11.285.632c-5.502 0-9.982 4.48-9.985 9.987-.001 2.06.536 3.939 1.554 5.703L1.87 20.345l4.777-1.191zm11.758-5.321c-.328-.164-1.94-.959-2.241-1.07-.3-.11-.52-.165-.74.165-.22.33-.85 1.07-1.04 1.29-.19.22-.38.24-.71.075-.327-.164-1.385-.511-2.637-1.63-1-.89-1.674-1.99-1.87-2.32-.19-.33-.02-.508.14-.672.15-.145.328-.38.49-.57.165-.19.22-.33.33-.55.11-.22.05-.41-.02-.575-.07-.165-.74-1.785-1.01-2.44-.27-.648-.54-.56-.74-.57h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.127-1.15 2.748 0 1.62 1.18 3.19 1.34 3.41.165.22 2.322 3.546 5.625 4.97 1.066.46 1.899.73 2.548.938.8.25 1.53.22 2.106.13.64-.1 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.13-.3-.22-.63-.38z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
              {/* Contact Page */}
              <a
                href="/#contact"
                className="group px-8 py-4.5 rounded-2xl bg-transparent text-white font-sans text-sm font-black uppercase tracking-wider border-2 border-white/20 hover:border-brand-orange hover:text-brand-orange hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Get in Touch</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Quick Contact Card */}
          <div className="lg:col-span-5 flex justify-center relative w-full">
            <div className="w-full max-w-[320px] bg-white/4 border border-white/10 rounded-3xl p-6 shadow-[0_0_60px_rgba(255,69,0,0.08)] backdrop-blur-sm flex flex-col gap-5 text-left relative overflow-hidden">
              <div className="absolute inset-0 noise-overlay opacity-5 pointer-events-none" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-orange/15 border border-brand-orange/25 flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5 text-brand-orange"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-black text-white text-sm uppercase tracking-wider">
                    Start a Conversation
                  </p>
                  <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-0.5">
                    No commitment needed
                  </p>
                </div>
              </div>

              <hr className="border-white/5" />

              <div className="flex flex-col gap-3 font-mono text-[11px]">
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Tell us your idea or problem</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>We scope and design the solution</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" />
                  <span>We build, ship and support it</span>
                </div>
              </div>

              <hr className="border-white/5" />

              <div className="flex flex-col gap-1 font-mono text-[9px] text-slate-500 uppercase tracking-wider">
                <span>
                  WhatsApp:{" "}
                  <span className="text-white font-bold">
                    +1 (269) 207-8632
                  </span>
                </span>
                <span>
                  Email:{" "}
                  <span className="text-white font-bold">
                    contact@codemylegacy.com
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Specs */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-4 text-[10px] font-mono text-slate-500 gap-4 mt-auto w-full relative z-10">
          <span>CODE MY LEGACY // WEB &amp; MOBILE DEVELOPMENT STUDIO</span>
          <span className="text-brand-orange font-bold uppercase tracking-wider">
            TAKING NEW PROJECTS NOW
          </span>
        </div>
      </FlowSection>
    </FlowArt>
  );
}
