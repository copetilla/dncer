import { CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { EventSession } from "@/types/event-detail";
import { formatEventDate as formatDate } from "@/lib/events/eventFormatting";

export default function EventSessionCard({ session, singleEvent = false }: { session: EventSession; singleEvent?: boolean }) {
  const mapsUrl = session.google_maps_url && /^https:\/\//i.test(session.google_maps_url) ? session.google_maps_url : null;
  const statusLabel = session.status === "cancelled"
    ? singleEvent ? "Cancelado" : "Cancelada"
    : session.status === "completed"
      ? singleEvent ? "Finalizado" : "Finalizada"
      : singleEvent ? "Programado" : "Programada";
  const priceLabel = session.access_type === "ticket"
    ? "Acceso con entrada · consulta la tarifa con el organizador"
    : singleEvent ? "Precio del evento" : "Precio por sesión";

  return (
    <Card className={`rounded-3xl text-dncer-text shadow-none ring-dncer-border ${singleEvent ? "bg-dncer-primary-soft" : "bg-dncer-surface"}`}>
      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CalendarDays className="shrink-0 text-dncer-primary-ink" size={21} />
            <time dateTime={session.starts_at} className="font-semibold">
              {formatDate(session.starts_at, { day: "numeric", month: "long", year: "numeric" })}
            </time>
          </div>
          <Badge className="bg-dncer-secondary-soft text-dncer-text">{statusLabel}</Badge>
        </div>
        <div className={`grid gap-4 text-sm text-dncer-text-secondary ${singleEvent ? "grid-cols-1" : "sm:grid-cols-2"}`}>
          <p className="flex items-center gap-3">
            <Clock3 size={18} className="shrink-0" />
            {formatDate(session.starts_at, { hour: "numeric", minute: "2-digit" })}
            {session.ends_at && ` – ${formatDate(session.ends_at, { hour: "numeric", minute: "2-digit" })}`}
          </p>
          <div className="flex items-start gap-3">
            <MapPin size={18} className="mt-0.5 shrink-0" />
            <div>
              <p>{session.location_name ?? "Sede por confirmar"}</p>
              {session.location_address && <p className="mt-1 text-xs">{session.location_address}</p>}
              {mapsUrl && (
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-dncer-primary-ink underline underline-offset-4">
                  Ver ubicación
                </a>
              )}
            </div>
          </div>
          {session.capacity !== null && <p className="flex items-center gap-3"><Users size={18} className="shrink-0" />Capacidad: {session.capacity} personas</p>}
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-dncer-border pt-4 text-sm">
          <span className="text-dncer-text-secondary">{priceLabel}</span>
          {session.access_type !== "ticket" && (
            <span className="font-bold">
              {Number(session.price) === 0 ? "Gratis" : new Intl.NumberFormat("es-CR", { style: "currency", currency: session.currency, maximumFractionDigits: 0 }).format(Number(session.price))}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

