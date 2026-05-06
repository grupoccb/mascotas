const items = ["URGENCIAS 24/7", "★", "ATENCIÓN INMEDIATA", "★", "+56 9 4093 1564", "★", "CHICUREO · COLINA", "★"];

export function MarqueeUrgencia() {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="py-5 bg-accent text-bg overflow-hidden whitespace-nowrap border-y border-black/10">
      <div className="inline-flex gap-10 animate-marquee-fast">
        {repeated.map((it, i) => (
          <span key={i} className="font-body font-extrabold text-[22px] tracking-wide">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
