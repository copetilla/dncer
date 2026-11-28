import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroSearchBar from "./HeroSearchBar";
import HeroCategoryFilters from "./HeroCategoryFilters";
import type { DiscoveryFilters } from "./discovery-types";

export type { DiscoveryFilters } from "./discovery-types";

export default function DiscoveryHero({ filters }: { filters: DiscoveryFilters }) {
  return (
    <section aria-labelledby="hero-title">
      <div className="grid overflow-hidden rounded-lg bg-dncer-stage text-dncer-stage-text lg:min-h-[590px] lg:grid-cols-2">
        <div className="relative flex flex-col items-start justify-center px-6 py-12 md:px-12 md:py-16">
          <p className="mb-7 text-xs font-bold tracking-[.2em] uppercase">Para quienes no pueden quedarse quietos.</p>
          <h1 id="hero-title" className="text-[clamp(60px,7.4vw,112px)] leading-[.88] font-black tracking-[-.075em] uppercase">Sal.<br />Baila.<br /><span className="text-dncer-accent">Conecta.</span></h1>
          <p className="mt-7 max-w-sm text-base leading-relaxed opacity-75">Clases que te retan. Eventos que se sienten. Gente que se mueve como tú.</p>
          <Link href="/events" className="mt-8 inline-flex items-center gap-7 rounded-full bg-dncer-accent px-7 py-4 text-xs font-extrabold text-dncer-ink uppercase transition-transform hover:-translate-y-1">Encuentra tu próximo plan <ArrowUpRight size={20} /></Link>
        </div>
        <div className="relative min-h-[350px] overflow-hidden bg-dncer-secondary md:min-h-[450px]">
          <Image src="/dancer.jpg" alt="Bailarina en movimiento" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[center_25%]" />
          <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 rounded-md bg-dncer-stage/90 p-5 text-dncer-stage-text md:right-8 md:bottom-8 md:left-8">
            <p className="text-2xl leading-none font-black tracking-tight uppercase">Tu gente.<br />Tu ritmo.</p>
            <a href="#descubre" aria-label="Explorar clases y eventos" className="grid size-12 shrink-0 place-items-center rounded-full bg-dncer-accent text-dncer-ink"><ArrowDown size={24} /></a>
          </div>
        </div>
      </div>
      <div id="descubre" className="scroll-mt-6 border-b border-dncer-border py-8 md:py-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><h2 className="text-2xl font-black tracking-tight uppercase md:text-3xl">Menos vueltas. Más baile.</h2><p className="text-sm text-dncer-text-secondary">Encuentra dónde quieres estar.</p></div>
        <HeroSearchBar filters={filters} />
        <HeroCategoryFilters filters={filters} />
      </div>
    </section>
  );
}

