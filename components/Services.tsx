"use client";

import { motion } from "framer-motion";

const services = [
  { n: "01", t: "Urgencias 24/7", d: "Atención inmediata, todos los días.", img: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=700&h=900&fit=crop&q=85", color: "#F97316" },
  { n: "02", t: "Hospitalización", d: "Monitoreo permanente con visitas.", img: "https://images.unsplash.com/photo-1583512603806-077998240c7a?w=700&h=900&fit=crop&q=85", color: "#0D9488" },
  { n: "03", t: "Oftalmología", d: "Patologías oculares complejas.", img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=700&h=900&fit=crop&q=85", color: "#F97316" },
  { n: "04", t: "Cirugía", d: "Tejidos blandos y ortopédicas.", img: "https://images.unsplash.com/photo-1559190394-df5a28aab5c5?w=700&h=900&fit=crop&q=85", color: "#0D9488" },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } } };

export function Services() {
  return (
    <section id="servicios" className="px-6 sm:px-14 py-32 md:py-36 bg-bg">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
        <div>
          <div className="text-xs tracking-[0.3em] font-semibold text-accent mb-6">/02 — QUÉ HACEMOS</div>
          <h2 className="font-body font-extrabold leading-[0.9] tracking-[-0.05em] text-[72px] md:text-[120px] text-fg">
            Servicios.
          </h2>
        </div>
        <a className="text-sm text-fg underline underline-offset-4 cursor-pointer">Ver todos →</a>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {services.map((s) => (
          <motion.div
            key={s.n}
            variants={item}
            className="relative aspect-[3/4] rounded-md overflow-hidden cursor-pointer group"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${s.img})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg/85" />
            <div className="absolute top-5 left-5 right-5 flex justify-between text-fg text-xs tracking-[0.2em] font-semibold">
              <span style={{ color: s.color }}>/{s.n}</span>
              <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </div>
            <div className="absolute bottom-6 left-5 right-5">
              <h3 className="font-heading text-[28px] md:text-[32px] font-medium tracking-[-0.02em] text-fg mb-1.5">
                {s.t}
              </h3>
              <p className="text-[13px] text-fg/75 leading-[1.5]">{s.d}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
