"use client";

import { motion } from "framer-motion";

const equipo = [
  { name: "Dra. Daniela Loyola", rol: "Oftalmología", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=800&fit=crop&q=85" },
  { name: "Dr. Tomás Riquelme", rol: "Urgencias 24/7", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&h=800&fit=crop&q=85" },
  { name: "Dra. Camila Ortiz", rol: "Cirugía", img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=800&fit=crop&q=85" },
  { name: "Dr. Sebastián Pérez", rol: "Medicina felina", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=800&fit=crop&q=85" },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } } };

export function Equipo() {
  return (
    <section id="equipo" className="px-6 sm:px-14 py-32 md:py-36 bg-bg">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-14 gap-6">
        <div>
          <div className="text-xs tracking-[0.3em] font-semibold text-accent mb-6">/04 — EL EQUIPO</div>
          <h2 className="font-body font-extrabold leading-[0.9] tracking-[-0.05em] text-[72px] md:text-[120px] text-fg">
            Especialistas.
          </h2>
        </div>
      </div>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {equipo.map((p, i) => (
          <motion.div key={p.name} variants={item} className="relative aspect-[3/4] rounded-md overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${p.img})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg/90" />
            <div className="absolute top-4 left-4 text-[11px] text-fg tracking-[0.2em] font-semibold">
              /0{i + 1}
            </div>
            <div className="absolute bottom-6 left-5 right-5 text-fg">
              <div className="font-heading text-[20px] md:text-[22px] font-medium tracking-[-0.02em]">{p.name}</div>
              <div className="text-[12px] text-accent mt-1 tracking-[0.1em] uppercase font-semibold">{p.rol}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
