"use client";

import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="contacto" className="relative h-[600px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=1800&h=1200&fit=crop&q=85)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/50 to-bg/90" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative h-full flex flex-col justify-center items-center text-center px-6 z-10"
      >
        <div className="text-xs tracking-[0.3em] font-semibold text-accent mb-6">/05 — EMERGENCIA</div>
        <h3 className="font-heading font-light leading-[0.9] tracking-[-0.05em] text-[80px] md:text-[144px] text-fg mb-10">
          Estamos
          <br />
          <span className="italic text-accent">despiertos.</span>
        </h3>
        <a
          href="tel:+56940931564"
          className="inline-flex items-center gap-4 bg-accent text-white px-10 md:px-12 py-6 rounded-full font-bold text-[22px] shadow-[0_16px_48px_rgba(249,115,22,0.4)] cursor-pointer hover:scale-[1.03] transition-transform"
        >
          <span className="w-3 h-3 rounded-full bg-white animate-pulse-ring" />
          +56 9 4093 1564
        </a>
      </motion.div>
    </section>
  );
}
