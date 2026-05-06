"use client";

import { motion } from "framer-motion";

export function Testimonials() {
  return (
    <section id="opiniones" className="px-6 sm:px-14 py-36 md:py-44 bg-cream text-ink relative overflow-hidden">
      <div
        className="font-heading text-[280px] md:text-[360px] font-light leading-[0.7] text-accent absolute top-16 left-10 opacity-[0.18] italic select-none pointer-events-none"
        aria-hidden
      >
        “
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-[1100px] mx-auto relative"
      >
        <div className="text-xs tracking-[0.3em] font-semibold text-accent mb-8">/03 — TUS PALABRAS</div>
        <p className="font-heading font-light leading-[1.08] tracking-[-0.03em] text-[40px] md:text-[72px]">
          Soy mamá helicóptero, me contestaban el teléfono cada segundo que llamé y me dejaron{" "}
          <span className="italic text-teal">casi pasarme el día entero</span> acompañando a mi bebé. Para mí, 5
          estrellas es poco.
        </p>
        <div className="mt-14 flex flex-col md:flex-row md:justify-between md:items-center gap-4 pt-8 border-t border-ink/15">
          <div className="flex gap-4 items-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal to-emerald-600 text-white flex items-center justify-center font-bold text-lg">
              MV
            </div>
            <div>
              <div className="font-semibold">Mónica Vásquez</div>
              <div className="text-[13px] text-ink/55">Hace 3 meses · Reseña en Google</div>
            </div>
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-accent">★★★★★</span>
            <span className="text-ink/55">4,1 · 173 reseñas</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
