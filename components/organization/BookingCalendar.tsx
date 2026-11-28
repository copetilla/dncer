"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock3, MapPin, ArrowUpRight, X } from "lucide-react";
import type { OrganizationSession } from "@/types/organization";
import { classTime, dateLabel, dayKey, money } from "./organizationFormatting";

export default function BookingCalendar({ sessions, timeZone, isDemo }: { sessions: OrganizationSession[]; timeZone: string; isDemo: boolean }) {
  const initial = sessions[0] ? dayKey(sessions[0].startsAt, timeZone) : dayKey(new Date(), timeZone);
  const [selected, setSelected] = useState(initial);
  const [month, setMonth] = useState(() => new Date(`${initial.slice(0, 7)}-01T12:00:00Z`));
  const [booking, setBooking] = useState<OrganizationSession | null>(null);
  const year = month.getUTCFullYear();
  const monthNumber = month.getUTCMonth();
  const offset = (month.getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, monthNumber + 1, 0)).getUTCDate();
  const dateKeys = new Set(sessions.map((session) => dayKey(session.startsAt, timeZone)));
  const classes = sessions.filter((session) => dayKey(session.startsAt, timeZone) === selected);
  function moveMonth(delta: number) { setMonth(new Date(Date.UTC(year, monthNumber + delta, 1, 12))); }

  return <section className="mt-12 border-t border-dncer-border pt-10" aria-labelledby="booking-title">
    <p className="text-xs font-bold tracking-widest text-dncer-text-secondary uppercase">Haz espacio para bailar</p><h2 id="booking-title" className="mt-2 text-3xl font-black tracking-tight uppercase">Tu próxima clase.</h2>
    <div className="mt-6 grid gap-8 lg:grid-cols-[360px_1fr]">
      <div className="self-start rounded-xl border border-dncer-border p-5">
        <div className="mb-5 flex items-center justify-between"><button type="button" aria-label="Mes anterior" onClick={() => moveMonth(-1)} className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-dncer-surface-secondary"><ChevronLeft size={18} /></button><h3 aria-live="polite" className="text-sm font-bold capitalize">{month.toLocaleDateString("es-CR", { month: "long", year: "numeric", timeZone: "UTC" })}</h3><button type="button" aria-label="Mes siguiente" onClick={() => moveMonth(1)} className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-dncer-surface-secondary"><ChevronRight size={18} /></button></div>
        <div className="grid grid-cols-7 gap-1 text-center">{["L", "M", "X", "J", "V", "S", "D"].map((label, i) => <span key={i} className="pb-3 text-xs text-dncer-text-secondary">{label}</span>)}{Array.from({ length: offset }, (_, i) => <span key={`empty-${i}`} />)}{Array.from({ length: count }, (_, i) => {
          const key = `${year}-${String(monthNumber + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
          const hasClass = dateKeys.has(key);
          return <button type="button" key={key} aria-label={`${i + 1}, ${hasClass ? "con clases" : "sin clases"}`} aria-pressed={selected === key} onClick={() => { setSelected(key); setBooking(null); }} className={`relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-full text-sm ${selected === key ? "bg-dncer-primary font-bold text-dncer-primary-foreground" : "hover:bg-dncer-surface-secondary"}`}>{i + 1}{hasClass && <span className="absolute bottom-1 size-1 rounded-full bg-current" />}</button>;
        })}</div><p className="mt-5 text-xs text-dncer-text-secondary">● Días con clases · {timeZone.replaceAll("_", " ")}</p>
      </div>
      <div><h3 className="mb-4 text-lg font-bold capitalize" aria-live="polite">{dateLabel(`${selected}T12:00:00Z`, "UTC")}</h3>
        <div className="space-y-3">{classes.length === 0 && <div className="rounded-xl bg-dncer-surface-secondary px-6 py-12 text-center"><p className="font-bold">Un día para recargar.</p><p className="mt-2 text-sm text-dncer-text-secondary">No hay clases programadas para esta fecha. Prueba otro día.</p></div>}
          {classes.map((session) => <article key={session.id} className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-dncer-border p-5"><div><p className="flex items-center gap-2 text-xs font-semibold text-dncer-text-secondary"><Clock3 size={14} />{classTime(session.startsAt, timeZone)} – {classTime(session.endsAt, timeZone)}</p><h4 className="mt-2 text-lg font-bold">{session.title}</h4><p className="mt-2 flex items-center gap-2 text-xs text-dncer-text-secondary"><MapPin size={13} />{session.location}</p><p className="mt-3 text-xs">{money(session.price, session.currency)}{session.capacity !== null && ` · Capacidad: ${session.capacity} personas`}</p></div><button type="button" onClick={() => setBooking(session)} className="inline-flex cursor-pointer items-center gap-4 rounded-full bg-dncer-primary px-5 py-3 text-xs font-bold text-dncer-primary-foreground">Reservar <ArrowUpRight size={16} /></button></article>)}
        </div>
        {booking && <div role="status" className="mt-4 rounded-xl border border-dncer-primary bg-dncer-primary-soft p-5"><div className="flex items-start justify-between gap-3"><h4 className="font-bold">{booking.title}</h4><button type="button" aria-label="Cerrar detalle de reserva" onClick={() => setBooking(null)} className="cursor-pointer"><X size={18} /></button></div><p className="mt-2 text-sm">{dateLabel(booking.startsAt, timeZone)} · {classTime(booking.startsAt, timeZone)}</p><p className="mt-3 text-sm text-dncer-text-secondary">{isDemo ? "Esta es una clase de demostración. No se ha realizado ninguna reserva." : "Las reservas en línea aún no están habilitadas. Contacta a la academia para confirmar disponibilidad y reservar."}</p></div>}
      </div>
    </div>
  </section>;
}
