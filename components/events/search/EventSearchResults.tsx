import Link from "next/link";
import { SearchX } from "lucide-react";
import DiscoveryEventCard, { type DiscoveryEvent } from "@/components/dance/discovery-event-card";

export default function EventSearchResults({ events }: { events: DiscoveryEvent[] }) {
  return (
    <section aria-labelledby="results-title" className="py-10">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="results-title" className="text-2xl font-bold tracking-tight">Tu próxima pista</h2>
        <p role="status" className="text-sm text-dncer-text-secondary">{events.length} {events.length === 1 ? "evento encontrado" : "eventos encontrados"}</p>
      </div>
      <p className="mb-5 text-xs text-dncer-text-secondary">Eventos ficticios para explorar el diseño. No admiten reservas ni compras.</p>
      {events.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {events.map((event) => <DiscoveryEventCard key={event.id} event={event} />)}
        </div>
      ) : (
        <div className="rounded-3xl border border-dncer-border bg-dncer-surface px-6 py-14 text-center">
          <SearchX className="mx-auto text-dncer-primary-ink" size={32} />
          <h3 className="mt-5 text-xl font-semibold">Todavía no hay una pista con esos filtros.</h3>
          <p className="mt-3 text-sm text-dncer-text-secondary">Prueba otro estilo, lugar o fecha.</p>
          <Link href="/events" className="mt-6 inline-flex rounded-full bg-dncer-primary px-6 py-3 text-sm text-dncer-primary-foreground">Ver todos los eventos</Link>
        </div>
      )}
    </section>
  );
}

