"use client";

import { motion } from "framer-motion";

const stats = [
  { n: "12", t: "años abiertos" },
  { n: "8.5K", t: "mascotas" },
  { n: "24/7", t: "siempre" },
];

export function SplitIntro() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 min-h-[640px]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="px-8 md:px-16 py-24 bg-bg flex flex-col justify-center"
      >
        <div className="text-xs tracking-[0.3em] font-semibold text-accent mb-7">/01 — POR QUÉ EXISTIMOS</div>
        <h2 className="font-heading font-light leading-[0.96] tracking-[-0.04em] text-[56px] md:text-[84px] text-fg mb-8">
          Cada animal <span className="italic text-accent">merece</span> sentirse en casa.
        </h2>
        <p className="text-[17px] leading-[1.6] text-fg/70 max-w-[480px]">
          Existimos para que ningún tutor se sienta solo a las 3 de la mañana cuando algo no va bien. Y para que la consulta de rutina sea, también, un buen rato.
        </p>
        <div className="flex gap-12 mt-14">
          {stats.map((s) => (
            <div key={s.t}>
              <div className="font-heading text-[56px] font-normal tracking-[-0.03em] leading-none text-accent">{s.n}</div>
              <div className="text-xs text-fg/60 mt-1.5 tracking-[0.1em] uppercase">{s.t}</div>
            </div>
          ))}
        </div>
      </motion.div>
      <div className="relative overflow-hidden min-h-[400px]">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=1000&h=1200&fit=crop&q=85)",
          }}
        />
        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end text-fg">
          <span className="font-heading italic text-lg">“Como en casa”</span>
          <span className="tracking-[0.2em] text-[11px] opacity-70">FRAME 01</span>
        </div>
      </div>
    </section>
  );
}
