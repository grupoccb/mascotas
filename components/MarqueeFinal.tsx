const items = ["AMOR", "★", "CIENCIA", "★", "FAMILIA", "★", "24 HORAS", "★", "CONFIANZA", "★", "CHICUREO", "★"];

export function MarqueeFinal() {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="py-8 bg-bg text-fg overflow-hidden whitespace-nowrap border-t border-fg/10">
      <div className="inline-flex gap-14 animate-marquee">
        {repeated.map((it, i) => (
          <span
            key={i}
            className={`font-heading font-light text-[40px] md:text-[64px] tracking-[-0.03em] ${
              it === "★" ? "text-accent not-italic" : "italic text-fg"
            }`}
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
