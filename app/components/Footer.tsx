"use client";

import { motion } from "framer-motion";

const links = [
  { logo: "GITHUB", url: "https://github.com/MJServices" },
  { logo: "INSTAGRAM", url: "https://www.instagram.com/minhaj.devv/" },
  { logo: "LINKEDIN", url: "https://www.linkedin.com/in/m-minhaj/" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Footer() {
  return (
    <footer className="bg-[#F4F4F5] text-zinc-600 border-t-2 border-black py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {/* Brand Info */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-4 md:col-span-2"
          >
            <div className="flex items-center gap-3 group">
              <img
                src="/assets/images/logo.png"
                alt="Code My Legacy"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="font-sans text-xs text-zinc-500 max-w-sm leading-relaxed mt-2">
              We design and develop web and mobile applications that help
              businesses grow. From your first idea to a fully shipped product —
              we build it end to end.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-3">
              {links.map((obj) => (
                <a
                  key={obj.logo}
                  href={obj.url}
                  className="w-16 h-8.5 rounded-lg bg-white border-2 border-black flex items-center justify-center text-black hover:bg-brand-orange hover:text-white hover:border-brand-orange hover:scale-105 active:scale-95 transition-all duration-300 font-mono text-[10px] font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  {obj.logo}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-black text-black uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-brand-orange" />
              <span>// PAGES</span>
            </h4>
            <div className="flex flex-col gap-3 text-xs font-medium">
              <a
                href="/#services"
                className="hover:text-brand-orange hover:translate-x-0.5 transition-all text-zinc-500"
              >
                Services
              </a>
              <a
                href="/portfolio"
                className="hover:text-brand-orange hover:translate-x-0.5 transition-all text-zinc-500"
              >
                Portfolio
              </a>
              <a
                href="/#contact"
                className="hover:text-brand-orange hover:translate-x-0.5 transition-all text-zinc-500"
              >
                Contact Us
              </a>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-black text-black uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-brand-blue" />
              <span>// CONTACT</span>
            </h4>
            <div className="flex flex-col gap-2 font-mono text-[9.5px] text-zinc-500 bg-white p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span>STATUS: OPEN FOR PROJECTS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="border-t border-black/10 pt-2 mt-1 flex flex-col gap-1.5">
                <div className="text-black font-bold">+92 3122195458</div>
                <div className="text-black font-bold">+1 (269) 207-8632</div>
                <div className="text-zinc-400">contact@codemylegacy.com</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t-2 border-black/10 text-[10px] font-mono text-zinc-400 gap-4"
        >
          <span className="tracking-wide">
            &copy; {new Date().getFullYear()} CODE MY LEGACY. All rights
            reserved.
          </span>
          <span className="flex items-center gap-2">
            Built with
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            passion and
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
            precision.
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
