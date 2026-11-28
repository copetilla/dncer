import { CalendarDays, MapPin, Music2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatEventDate } from "@/lib/events/eventFormatting";
import type { EventDetailData } from "@/types/event-detail";

export default function EventOverview({ event }: { event: EventDetailData }) {
  const firstSession = event.sessions[0];
  const singleEvent = event.sessions.length === 1;
  return (
    <header>
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-dncer-secondary-soft text-dncer-primary-ink"><Music2 size={18} /></span>
        <div><p className="text-[10px] font-semibold uppercase tracking-widest text-dncer-text-secondary">Organizado por</p><p className="mt-1 text-sm font-semibold">{event.organizer}</p></div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Badge className="h-auto bg-dncer-primary-soft px-3 py-1 text-dncer-primary-ink">{event.category}</Badge>
        <Badge className="h-auto bg-dncer-secondary-soft px-3 py-1 text-dncer-text">{event.style}</Badge>
      </div>
      <h1 className="mt-4 break-words text-3xl leading-[1.1] font-extrabold tracking-[-.045em] sm:text-4xl xl:text-5xl">{event.title}</h1>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4 text-sm">
        <div className="flex min-w-0 items-start gap-2 text-dncer-text-secondary">
          <MapPin size={18} className="mt-0.5 shrink-0 text-dncer-primary-ink" />
          <span>{singleEvent ? firstSession.location_name ?? "Sede por confirmar" : "Consulta la ubicación de cada sesión"}</span>
        </div>
        <div className="flex items-start gap-2">
          <CalendarDays size={18} className="mt-0.5 shrink-0 text-dncer-primary-ink" />
          {singleEvent ? (
            <div><time dateTime={firstSession.starts_at} className="font-semibold">{formatEventDate(firstSession.starts_at, { day: "numeric", month: "short", year: "numeric" })}</time><p className="mt-1 text-dncer-text-secondary">{formatEventDate(firstSession.starts_at, { hour: "numeric", minute: "2-digit" })}</p></div>
          ) : <p className="font-semibold">{event.sessions.length ? `${event.sessions.length} sesiones` : "Fechas por anunciar"}</p>}
        </div>
      </div>
    </header>
  );
}

