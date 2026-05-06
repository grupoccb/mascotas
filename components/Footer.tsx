const cols = [
  { t: "VISITA", l: ["Poniente 4", "Chicureo, Colina", "Región Metropolitana"] },
  { t: "CONTACTO", l: ["+56 9 4093 1564", "Atención 24h", "urgencias@animalcare.cl"] },
  { t: "SERVICIOS", l: ["Urgencias", "Hospitalización", "Oftalmología", "Cirugía"] },
];

export function Footer() {
  return (
    <footer className="px-6 sm:px-14 pt-20 pb-12 bg-bg text-fg border-t border-fg/10">
      <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 md:gap-14">
        <div className="col-span-2 md:col-span-1">
          <div className="font-heading text-[56px] md:text-[64px] font-normal tracking-[-0.03em] leading-none">
            Animal Care<span className="text-accent">.</span>
          </div>
          <p className="text-sm text-fg/55 mt-5 max-w-[360px] leading-[1.5]">
            Hospital veterinario en Chicureo. Atención de urgencias las 24 horas, los 365 días.
          </p>
          <div className="flex gap-3 mt-7">
            {["IG", "FB", "GG"].map((s) => (
              <div key={s} className="w-10 h-10 rounded-full border border-fg/20 flex items-center justify-center text-[11px] font-bold tracking-wide cursor-pointer hover:bg-accent hover:border-accent transition-colors">
                {s}
              </div>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.t}>
            <div className="text-[11px] tracking-[0.25em] font-bold text-accent mb-5">{c.t}</div>
            {c.l.map((li) => (
              <div key={li} className="text-sm mb-2 text-fg/75">{li}</div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-16 pt-6 border-t border-fg/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-fg/40">
        <span>© {new Date().getFullYear()} Clínica Veterinaria Animal Care</span>
        <span>★ 4,1 · 173 reseñas en Google</span>
      </div>
    </footer>
  );
}
