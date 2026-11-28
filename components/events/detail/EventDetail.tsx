import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import EventHero from "./EventHero";
import EventOverview from "./EventOverview";
import EventAccessSummary from "./EventAccessSummary";
import EventLocationCard from "./EventLocationCard";
import EventSessionCard from "./EventSessionCard";
import EventShareButton from "./EventShareButton";
import type { EventDetailData } from "@/types/event-detail";

export default function EventDetail({ event }: { event: EventDetailData }) {
  const singleSession = event.sessions.length === 1 ? event.sessions[0] : null;
  return (
    <main className="pb-12">
      <div className="flex items-start justify-between gap-4 py-5">
        <Link href="/events" className="inline-flex items-center gap-2 py-2 text-sm text-dncer-text-secondary hover:text-dncer-primary-ink">
          <ArrowLeft size={16} />Explorar eventos
        </Link>
        <EventShareButton title={event.title} />
      </div>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 xl:gap-12">
        <div className="min-w-0 space-y-5 lg:sticky lg:top-6">
          <EventHero event={event} />
          {singleSession && <div className="hidden lg:block"><EventLocationCard session={singleSession} /></div>}
        </div>
        <div className="min-w-0 space-y-7 lg:pt-2">
          <EventOverview event={event} />
          <EventAccessSummary event={event} />
          <section>
            <h2 className="text-lg font-bold tracking-tight">Sobre el evento</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-dncer-text-secondary md:text-base">
              {event.description || "El organizador aún no ha añadido una descripción."}
            </p>
          </section>
          {singleSession ? (
            <section id="event-info" className="scroll-mt-6" aria-labelledby="event-info-title">
              <h2 id="event-info-title" className="mb-4 text-lg font-bold">Información del evento</h2>
              <EventSessionCard session={singleSession} singleEvent />
            </section>
          ) : (
            <section id="sesiones" className="scroll-mt-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold">Fechas y sesiones</h2>
                <span className="text-xs text-dncer-text-secondary">{event.sessions.length} sesiones</span>
              </div>
              <div className="space-y-4">
                {event.sessions.map((session) => <EventSessionCard key={session.id} session={session} />)}
                {event.sessions.length === 0 && <p className="rounded-3xl bg-dncer-surface p-6 text-sm text-dncer-text-secondary">Las fechas se anunciarán próximamente.</p>}
              </div>
            </section>
          )}
          {singleSession && <div className="lg:hidden"><EventLocationCard session={singleSession} /></div>}
          {event.isDemo && <p className="text-xs leading-5 text-dncer-text-muted">Vista previa con datos ficticios. No admite reservas ni compras.</p>}
          <Link href="/events" className="inline-flex items-center gap-2 text-sm font-medium text-dncer-primary-ink">Descubre más eventos<ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </main>
  );
}

