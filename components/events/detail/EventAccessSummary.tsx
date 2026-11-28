import { ArrowDownRight } from "lucide-react";
import { formatEventPrice } from "@/lib/events/eventFormatting";
import type { EventDetailData } from "@/types/event-detail";

export default function EventAccessSummary({ event }: { event: EventDetailData }) {
  const singleEvent = event.sessions.length === 1;
  const reservableSessions = event.sessions.filter((session) => session.access_type === "reservation" && session.status === "scheduled");
  const sameCurrency = new Set(reservableSessions.map((session) => session.currency)).size === 1;
  const price = reservableSessions.length && sameCurrency
    ? formatEventPrice(Math.min(...reservableSessions.map((session) => Number(session.price))), reservableSessions[0].currency)
    : null;
  const label = price ? `${singleEvent ? "" : "Desde "}${price}` : event.sessions.some((session) => session.access_type === "ticket") ? "Acceso con entrada" : "Consulta los detalles";
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dncer-border bg-dncer-surface p-5" aria-label="Acceso al evento">
      <div>
        <p className="text-xl font-bold tracking-tight">{label}</p>
        <p className="mt-1 text-xs leading-5 text-dncer-text-secondary">{event.isDemo ? "Evento de prueba · Acceso no disponible" : "Reservas y compra próximamente"}</p>
      </div>
      <a href={singleEvent ? "#event-info" : "#sesiones"} className="inline-flex items-center justify-center gap-2 rounded-full bg-dncer-primary px-5 py-3 text-xs font-semibold text-dncer-primary-foreground hover:bg-dncer-primary-hover">
        {singleEvent ? "Ver detalles" : "Ver sesiones"}<ArrowDownRight size={16} />
      </a>
    </section>
  );
}

