import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DiscoveryEventCard, { type DiscoveryEvent } from "./discovery-event-card";

export default function DiscoveryEventSection({ events }: { events: DiscoveryEvent[] }) {
  return (
    <section id="eventos" className="min-w-0 scroll-mt-5 py-10 md:py-14">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="mb-3 text-xs font-bold tracking-[.18em] text-dncer-text-secondary uppercase">Descubre la escena</p><h2 className="text-4xl leading-none font-black tracking-[-.055em] uppercase md:text-6xl">Tu próxima pista.</h2></div>
        <Link href="/events" className="flex items-center gap-3 border-b border-dncer-text pb-2 text-xs font-bold uppercase">Explorar eventos <ArrowUpRight size={18} /></Link>
      </div>
      <p className="mb-5 text-xs text-dncer-text-secondary">Selección de muestra · Eventos ficticios para explorar el diseño</p>
      <div aria-label="Eventos de muestra" tabIndex={0} className="grid snap-x snap-mandatory auto-cols-[240px] grid-flow-col gap-5 overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:thin] md:auto-cols-[calc((100%-40px)/3)] xl:auto-cols-[calc((100%-60px)/4)]">
        {events.map((event) => <DiscoveryEventCard key={event.id} event={event} />)}
      </div>
      {events.length === 0 && <div className="border border-dncer-border p-6 text-sm text-dncer-text-secondary"><p>No hay eventos de muestra con estos filtros.</p><Link href="/#eventos" className="mt-3 inline-block underline underline-offset-4">Quitar filtros</Link></div>}
    </section>
  );
}
