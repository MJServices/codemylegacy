"use client";

import { motion } from "framer-motion";

/* ─── variants ─── */
const headerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const headerItemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const cardVariants = (index: number) => ({
  hidden: {
    opacity: 0,
    x: index % 2 === 0 ? -40 : 40,
    y: 20,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: (index % 2) * 0.12,
    },
  },
});

interface ServiceCardProps {
  title: string;
  description: string;
  badge: string;
  iconType: "code" | "cloud" | "frontend" | "chart";
  themeColor: "orange" | "blue";
  techList: string[];
  index: number;
}

export default function Services() {
  const services = [
    {
      title: "Website Development",
      description:
        "We build high-performance, responsive websites using the latest technologies. From marketing sites to complex web applications, we ensure speed, SEO, and scalability.",
      badge: "Web Development",
      iconType: "frontend" as const,
      themeColor: "orange" as const,
      techList: ["Next.js & React", "Tailwind CSS", "Headless CMS", "SEO Optimization"],
    },
    {
      title: "App Development",
      description:
        "We design and build native and cross-platform mobile apps for iOS and Android. High-performing, feature-rich apps tailored to your business needs.",
      badge: "Mobile Apps",
      iconType: "code" as const,
      themeColor: "blue" as const,
      techList: ["React Native", "Flutter", "iOS & Android", "API Integrations"],
    },
    {
      title: "UI/UX Design",
      description:
        "User-centered design that looks stunning and converts. We craft intuitive user journeys, wireframes, and high-fidelity Figma designs ready for implementation.",
      badge: "Design",
      iconType: "chart" as const,
      themeColor: "orange" as const,
      techList: ["Figma Design", "User Research", "Wireframing", "Interactive Prototypes"],
    },
  ];

  return (
    <section id="services" className="py-28 bg-[#EDEDED] border-y-2 border-black/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
      <div className="absolute inset-0 noise-overlay opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="flex flex-col gap-4">
            <motion.span variants={headerItemVariants} className="font-mono text-xs font-black uppercase tracking-widest text-brand-blue flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-blue" />
              <span>// OUR EXPERTISE</span>
            </motion.span>
            <motion.h2 variants={headerItemVariants} className="font-display text-4xl md:text-5.5xl font-black uppercase text-black leading-[1.05]">
              We specialize in <br />
              <span className="text-brand-orange text-glow-orange">Stunning Web &amp; App Development.</span>
            </motion.h2>
          </div>
          <motion.p
            variants={headerItemVariants}
            className="font-sans text-base md:text-lg text-black/65 max-w-md font-light leading-relaxed border-l-2 border-brand-orange/20 pl-6 py-2"
          >
            We design, develop, and deploy premium digital products. Our team brings concepts to life with cutting-edge engineering and user-first aesthetics.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              variants={cardVariants(i)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="h-full"
            >
              <ServiceCard {...svc} index={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ title, description, badge, iconType, themeColor, techList, index }: ServiceCardProps) {
  const isOrange = themeColor === "orange";

  return (
    <div
      className={`group relative p-8 md:p-10 h-full rounded-2xl border-2 border-black bg-white transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 overflow-hidden flex flex-col justify-between ${
        isOrange
          ? "shadow-[4px_4px_0px_0px_rgba(255,69,0,1)] hover:shadow-[9px_9px_0px_0px_rgba(255,69,0,1)]"
          : "shadow-[4px_4px_0px_0px_rgba(65,105,225,1)] hover:shadow-[9px_9px_0px_0px_rgba(65,105,225,1)]"
      }`}
    >
      {/* Decorative mechanical corner brackets */}
      <span className="absolute top-2 left-2 font-mono text-[9px] text-black/15 font-bold uppercase tracking-widest">
        [SYS-0{index + 1}]
      </span>
      <span className="absolute top-2 right-2 font-mono text-[9px] text-black/15 font-bold">
        // OK
      </span>

      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between mb-10 gap-4 mt-2">
          <div
            className={`w-14 h-14 rounded-xl border-2 border-black flex items-center justify-center transition-all duration-300 bg-slate-50 group-hover:scale-105 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
              isOrange ? "text-brand-orange group-hover:bg-brand-orange/5" : "text-brand-blue group-hover:bg-brand-blue/5"
            }`}
          >
            {iconType === "code" && (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
            )}
            {iconType === "cloud" && (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
            )}
            {iconType === "frontend" && (
              <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
              </svg>
            )}
            {iconType === "chart" && (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v16.5M21 19.5H3.75M6.75 15h2.25V7.5H6.75V15zm4.5 0h2.25V10.5h-2.25V15zm4.5 0H18V4.5h-2.25V15z" />
              </svg>
            )}
          </div>

          <span
            className={`font-mono text-[9px] font-black tracking-widest uppercase border px-3 py-1 rounded-lg ${
              isOrange
                ? "border-brand-orange/30 bg-brand-orange/5 text-brand-orange premium-glow-orange"
                : "border-brand-blue/30 bg-brand-blue/5 text-brand-blue premium-glow-blue"
            }`}
          >
            {badge}
          </span>
        </div>

        <h3 className="font-display text-2.5xl font-black text-black mb-4 uppercase leading-none tracking-tight">
          {title}
        </h3>
        <p className="font-sans text-sm text-black/65 font-light leading-relaxed mb-8">
          {description}
        </p>
      </div>

      <div className="pt-6 border-t border-black/5 mt-auto">
        <h4 className="font-mono text-[9px] font-black text-black/40 uppercase tracking-widest mb-4 flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${isOrange ? "bg-brand-orange" : "bg-brand-blue"} animate-pulse`} />
          <span>// KEY VECTORS</span>
        </h4>
        <div className="grid grid-cols-2 gap-y-3 gap-x-4">
          {techList.map((tech, idx) => (
            <div key={idx} className="flex items-center gap-2 text-[12px] font-sans text-black/75">
              <span className={`w-1.5 h-1.5 rounded-full ${isOrange ? "bg-brand-orange" : "bg-brand-blue"}`} />
              <span className="font-bold text-black/85">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
