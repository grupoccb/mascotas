import { Hero } from "@/components/Hero";
import { MarqueeUrgencia } from "@/components/MarqueeUrgencia";
import { SplitIntro } from "@/components/SplitIntro";
import { Services } from "@/components/Services";
import { Momentos } from "@/components/Momentos";
import { Testimonials } from "@/components/Testimonials";
import { Equipo } from "@/components/Equipo";
import { MarqueeFinal } from "@/components/MarqueeFinal";
import { Gallery } from "@/components/Gallery";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-accent text-white px-4 py-2 rounded-lg z-50"
      >
        Ir al contenido principal
      </a>
      <main id="main" className="bg-bg text-fg">
        <Hero />
        <MarqueeUrgencia />
        <SplitIntro />
        <Services />
        <Momentos />
        <Testimonials />
        <Equipo />
        <MarqueeFinal />
        <Gallery />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
