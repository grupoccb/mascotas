"use client";

import { motion } from "framer-motion";

const navLinks = ["INICIO", "SERVICIOS", "EQUIPO", "OPINIONES", "CONTACTO"];

export function Hero() {
  return (
    <section className="relative h-[900px] overflow-hidden">
      {/* Foto */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1800&h=1200&fit=crop&q=85)",
          filter: "saturate(1.05) contrast(1.05)",
          backgroundPosition: "center 30%",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/55 via-bg/20 to-bg/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/55 to-transparent" />

      {/* Nav */}
      <header className="relative z-10 px-6 sm:px-14 py-8 flex items-center justify-between">
        <a href="/" className="font-heading text-3xl font-medium tracking-tight text-fg">
          Animal Care
        </a>
        <nav className="hidden md:flex gap-9 text-[13px] font-medium tracking-[0.06em] text-fg/85">
          {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-accent transition-colors cursor-pointer">
              {l}
            </a>
          ))}
        </nav>
        <a
          href="tel:+56940931564"
          className="inline-flex items-center gap-2.5 bg-accent text-white px-6 py-3.5 rounded-full font-semibold text-[13px] tracking-[0.04em] shadow-[0_8px_24px_rgba(249,115,22,0.35)] cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-pulse-ring" />
          URGENCIAS · 24h
        </a>
      </header>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-6 right-6 sm:left-14 sm:right-14 bottom-24 z-10"
      >
        <div className="text-xs tracking-[0.3em] font-semibold text-accent mb-6">
          ★ HOSPITAL VETERINARIO · CHICUREO · 24/7
        </div>
        <h1 className="font-body font-extrabold leading-[0.86] tracking-[-0.06em] text-fg text-[88px] sm:text-[140px] md:text-[180px] lg:text-[220px]">
          aquí{" "}
          <span className="font-heading font-light italic tracking-[-0.04em]">cuidamos</span>
          <br />
          como en <span className="text-accent">casa</span>.
        </h1>

        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-8 mt-12">
          <p className="max-w-md text-[17px] leading-[1.55] text-fg/85">
            Un hospital veterinario abierto las 24 horas. Especialistas, hospitalización, oftalmología, cirugía y la calma que necesita tu familia cuando más importa.
          </p>
          <div className="flex gap-5 items-center">
            <a
              href="#contacto"
              className="bg-fg text-bg px-9 py-5 rounded-full font-semibold text-[15px] inline-flex items-center gap-2.5 hover:bg-accent hover:text-white transition-colors cursor-pointer"
            >
              Reservar consulta <span>→</span>
            </a>
            <a href="tel:+56940931564" className="text-fg text-[15px] font-medium underline underline-offset-4 cursor-pointer">
              Llamar ahora
            </a>
          </div>
        </div>
      </motion.div>

      {/* Indicador scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 text-[11px] tracking-[0.3em] text-fg/60 z-10">
        <div className="w-px h-8 bg-fg/30" />
        <span>SCROLL</span>
      </div>
    </section>
  );
}
