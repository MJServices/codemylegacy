"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "top-3 mx-auto max-w-6xl px-4 md:px-6 py-2.5 rounded-2xl border border-black/10 bg-[#E6E6E6]/85 backdrop-blur-md shadow-[0_12px_40px_-15px_rgba(0,0,0,0.12)]"
          : "top-0 px-6 md:px-12 py-5 bg-transparent"
      }`}
    >
      <div className="w-full flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="flex items-center gap-3 group">
            <img
              src="/assets/images/logo.png"
              alt="Code My Legacy"
              className="h-12 w-auto object-contain"
            />
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {[
            { name: "Services", href: "/#services" },
            { name: "Portfolio", href: "/portfolio" },
            { name: "Contact", href: "/#contact" },
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-xs font-bold uppercase tracking-wider text-black/75 hover:text-black transition-custom relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-orange hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="/portfolio"
            className="relative px-5 py-2.5 rounded-xl border-2 border-black font-sans text-xs font-black uppercase tracking-wider text-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-custom active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
          >
            Portfolio
          </a>
          <a
            href="/#contact"
            className="relative px-5 py-2.5 rounded-xl bg-brand-orange font-sans text-xs font-black uppercase tracking-wider text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(65,105,225,1)] hover:bg-brand-blue hover:shadow-[3px_3px_0px_0px_rgba(255,69,0,1)] transition-custom active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
          >
            Start a Project
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl border border-black/20 text-black hover:border-black focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-0 right-0 mt-2 bg-[#E6E6E6] border border-black/20 p-6 flex flex-col gap-4 rounded-2xl shadow-xl backdrop-blur-xl"
          >
            {[
              { name: "Services", href: "/#services" },
              { name: "Portfolio", href: "/portfolio" },
              { name: "Contact", href: "/#contact" },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-sans text-sm font-bold uppercase tracking-wider text-black/85 hover:text-brand-orange py-1"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-2 border-t border-black/10 pt-4">
              <a
                href="/portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3 rounded-xl border-2 border-black font-sans text-xs font-black uppercase tracking-wider text-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                Portfolio
              </a>
              <a
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3 rounded-xl bg-brand-orange font-sans text-xs font-black uppercase tracking-wider text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(65,105,225,1)]"
              >
                Start a Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
