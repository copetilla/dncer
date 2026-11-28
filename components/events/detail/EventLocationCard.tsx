import { MapPin, ArrowUpRight } from "lucide-react";
import type { EventSession } from "@/types/event-detail";

export default function EventLocationCard({ session }: { session: EventSession }) {
  const mapsUrl = session.google_maps_url && /^https:\/\//i.test(session.google_maps_url) ? session.google_maps_url : null;
  return (
    <section className="rounded-3xl border border-dncer-border bg-dncer-surface p-5" aria-label="Ubicación del evento">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-dncer-primary-soft text-dncer-primary-ink"><MapPin size={20} /></span>
        <div><h2 className="font-semibold">{session.location_name ?? "Sede por confirmar"}</h2><p className="mt-1 text-sm leading-6 text-dncer-text-secondary">{session.location_address ?? "La dirección exacta se anunciará aquí."}</p></div>
      </div>
      {mapsUrl && <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-dncer-primary-ink">Abrir ubicación<ArrowUpRight size={16} /></a>}
    </section>
  );
}

