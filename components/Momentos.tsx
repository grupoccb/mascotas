"use client";

import { motion } from "framer-motion";

export function Momentos() {
  return (
    <section className="pb-32 md:pb-36 bg-bg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 sm:px-14 pb-14"
      >
        <h2 className="font-heading font-light leading-[0.95] tracking-[-0.04em] text-[56px] md:text-[96px] text-fg max-w-[1100px]">
          Momentos que <span className="italic text-accent">te recordamos</span>.
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="grid grid-cols-2 md:grid-cols-8 auto-rows-[90px] gap-2 px-6 sm:px-14"
      >
        <div className="md:col-span-4 row-span-5 col-span-2 rounded-md bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=900&h=900&fit=crop&q=85)" }} />
        <div className="md:col-span-2 row-span-3 hidden md:block rounded-md bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&h=600&fit=crop&q=85)" }} />
        <div className="md:col-span-2 row-span-5 hidden md:block rounded-md bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=900&fit=crop&q=85)" }} />
        <div className="md:col-span-2 col-span-2 row-span-2 rounded-md bg-accent text-bg p-5 flex flex-col justify-between">
          <div className="text-[11px] tracking-[0.2em] font-bold">EN VIVO</div>
          <div className="font-heading text-[22px] md:text-[24px] font-medium leading-[1.1] tracking-[-0.02em]">
            Ahora mismo en hospitalización: <span className="italic">3 amigos</span> recuperándose.
          </div>
        </div>
        <div className="md:col-span-3 col-span-2 row-span-3 rounded-md bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=900&h=600&fit=crop&q=85)" }} />
        <div className="md:col-span-5 col-span-2 row-span-3 rounded-md bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1559190394-df5a28aab5c5?w=1200&h=700&fit=crop&q=85)" }} />
      </motion.div>
    </section>
  );
}
