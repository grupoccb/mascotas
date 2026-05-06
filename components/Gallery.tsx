"use client";

import InteractiveBentoGallery from "@/components/ui/interactive-bento-gallery";

const mediaItems = [
  {
    id: 1,
    type: "image",
    title: "Atención con amor",
    desc: "Nuestro equipo trata cada mascota como familia.",
    url: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&h=600&fit=crop&q=80",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 2,
    type: "image",
    title: "Consulta general",
    desc: "Diagnósticos precisos para el bienestar de tu mascota.",
    url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop&q=80",
    span: "md:col-span-2 md:row-span-2 col-span-1 sm:col-span-2 sm:row-span-2",
  },
  {
    id: 3,
    type: "image",
    title: "Felices y sanos",
    desc: "Mascotas recuperadas y llenas de energía.",
    url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop&q=80",
    span: "md:col-span-1 md:row-span-3 sm:col-span-2 sm:row-span-2",
  },
  {
    id: 4,
    type: "image",
    title: "Cuidado felino",
    desc: "Especialistas en medicina felina y bienestar de gatos.",
    url: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=800&h=600&fit=crop&q=80",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 5,
    type: "image",
    title: "Hospitalización",
    desc: "Monitoreo constante y atención personalizada.",
    url: "https://images.unsplash.com/photo-1583512603806-077998240c7a?w=800&h=600&fit=crop&q=80",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 6,
    type: "image",
    title: "Cachorro en revisión",
    desc: "Control de vacunas y chequeo preventivo.",
    url: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop&q=80",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 7,
    type: "youtube",
    title: "Animal Care en video",
    desc: "Conoce nuestra clínica veterinaria y nuestro equipo.",
    url: "https://www.youtube.com/watch?v=rRwQUk2BPXU",
    span: "md:col-span-2 md:row-span-3 sm:col-span-2 sm:row-span-2",
  },
];

export function Gallery() {
  return (
    <section className="py-24 bg-cream text-ink" aria-labelledby="gallery-heading">
      <div className="text-center mb-2 px-4">
        <span className="inline-block text-xs tracking-[0.3em] font-semibold text-accent">
          /06 — GALERÍA
        </span>
      </div>
      <InteractiveBentoGallery
        mediaItems={mediaItems}
        title="Animal Care en imágenes"
        description="Arrastra y explora nuestra clínica, equipo y mascotas felices"
      />
    </section>
  );
}
