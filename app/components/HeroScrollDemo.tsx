"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { motion } from "framer-motion";
import Image from "next/image";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function HeroScrollDemo() {
  return (
    <section
      id="calculator"
      className="flex flex-col bg-[#09090B] border-y-2 border-black relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      {/* Scroll component container */}
      <div className="w-full flex flex-col items-center justify-center -mt-20 md:-mt-28">
        <ContainerScroll
          titleComponent={
            <motion.div
              className="flex flex-col items-center"
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.span
                variants={fadeUp}
                className="font-mono text-xs font-bold uppercase tracking-widest text-brand-orange mb-3"
              >
                // RESPONSIVE USER INTERFACES
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="font-display text-4xl md:text-[5rem] font-black uppercase text-white leading-[1.1] tracking-tight"
              >
                Experience the Power of <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-brand-orange text-glow-orange">
                  Premium Web Apps
                </span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="font-sans text-sm md:text-base text-zinc-400 max-w-xl mx-auto font-light mt-4 leading-relaxed"
              >
                Scroll down to witness how our applications render, scale, and function with pixel-perfect layouts and sub-second performance.
              </motion.p>
            </motion.div>
          }
        >
          <Image
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1400&auto=format&fit=crop"
            alt="Premium dashboard mockup showing high performance responsive user interface and statistics"
            height={720}
            width={1400}
            className="mx-auto rounded-2xl object-cover h-full object-top-left"
            draggable={false}
            priority
          />
        </ContainerScroll>
      </div>
    </section>
  );
}
