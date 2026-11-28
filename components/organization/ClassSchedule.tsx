"use client";

import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useState } from "react";
import type { OrganizationSession } from "@/types/organization";
import { classTime, dayKey } from "./organizationFormatting";

const escape = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char]!);

export default function ClassSchedule({ name, sessions, timeZone }: { name: string; sessions: OrganizationSession[]; timeZone: string }) {
  const [week, setWeek] = useState(0);
  if (!sessions.length) return <section className="rounded-xl border border-dncer-border p-8"><h2 className="text-2xl font-black uppercase">Pronto, más movimiento.</h2><p className="mt-3 text-sm text-dncer-text-secondary">La academia todavía no ha publicado sus próximas clases.</p></section>;
  // La misma lista de sesiones alimenta el horario visual y el calendario de reservas.
  const first = sessions[0] && dayKey(sessions[0].startsAt, timeZone);
  const start = new Date(`${first ?? "2000-01-03"}T12:00:00Z`);
  start.setUTCDate(start.getUTCDate() - (start.getUTCDay() + 6) % 7);
  start.setUTCDate(start.getUTCDate() + week * 7);
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    return { key: date.toISOString().slice(0, 10), label: date.toLocaleDateString("es-CR", { weekday: "short", day: "numeric", timeZone: "UTC" }) };
  });
  const groups = days.map((day) => sessions.filter((session) => dayKey(session.startsAt, timeZone) === day.key));
  const height = 225 + Math.max(1, ...groups.map((group) => group.length)) * 114;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="${height}" viewBox="0 0 1120 ${height}"><rect width="1120" height="${height}" rx="16" fill="#171817"/><text x="32" y="48" fill="#b8f34a" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="3">ENCUENTRA TU MOVIMIENTO</text><text x="32" y="91" fill="white" font-family="Arial,sans-serif" font-size="32" font-weight="800">${escape(name)}</text><text x="32" y="119" fill="#c7c8c6" font-family="Arial,sans-serif" font-size="13">${first ? `Semana del ${start.toLocaleDateString("es-CR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}` : "Sin clases programadas"} · ${escape(timeZone)}</text>${days.map((day, index) => `<text x="${32 + index * 152}" y="166" fill="#b8f34a" font-family="Arial,sans-serif" font-size="14" font-weight="700">${escape(day.label.toUpperCase())}</text>${groups[index].map((session, row) => `<rect x="${24 + index * 152}" y="${184 + row * 114}" width="142" height="102" rx="8" fill="#2b2d29"/><text x="${34 + index * 152}" y="${209 + row * 114}" fill="#b8f34a" font-family="Arial,sans-serif" font-size="15" font-weight="700">${escape(classTime(session.startsAt, timeZone))}</text><foreignObject x="${34 + index * 152}" y="${220 + row * 114}" width="122" height="58"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px Arial,sans-serif;color:white;line-height:1.4;overflow-wrap:anywhere">${escape(session.title)}</div></foreignObject>`).join("")}`).join("")}<text x="32" y="${height - 25}" fill="white" font-family="Arial,sans-serif" font-size="16" font-weight="800">dncer®</text></svg>`;
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return <section className="space-y-5" aria-labelledby="schedule-title">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-widest text-dncer-text-secondary uppercase">Tu semana en movimiento</p><h2 id="schedule-title" className="mt-2 text-3xl font-black tracking-tight uppercase">Elige tu ritmo.</h2></div><a href={src} download="horario-clases.svg" className="inline-flex items-center gap-2 rounded-full border border-dncer-border px-4 py-2.5 text-xs font-semibold"><Download size={15} /> Descargar horario</a></div>
    <div className="flex items-center justify-between gap-3 text-xs"><button type="button" aria-label="Semana anterior del horario" disabled={week === 0} onClick={() => setWeek(week - 1)} className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-dncer-border px-3 py-2 disabled:cursor-default disabled:opacity-40"><ChevronLeft size={14} />Anterior</button><p aria-live="polite" className="text-center text-dncer-text-secondary">Semana del {start.toLocaleDateString("es-CR", { timeZone: "UTC", day: "numeric", month: "long" })}</p><button type="button" aria-label="Semana siguiente del horario" disabled={days[6].key >= dayKey(sessions[sessions.length - 1].startsAt, timeZone)} onClick={() => setWeek(week + 1)} className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-dncer-border px-3 py-2 disabled:cursor-default disabled:opacity-40">Siguiente<ChevronRight size={14} /></button></div>
    <div className="overflow-x-auto rounded-xl bg-dncer-stage">
      {/* SVG generado con datos, sin optimización remota; conserva toda la tipografía del horario. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`Horario de ${name}. Las fechas y clases también se encuentran en el calendario de reservas.`} width={1120} height={height} className="h-auto w-full min-w-[760px]" />
    </div><p className="text-xs text-dncer-text-secondary">Horario generado desde las clases programadas. Desliza para ver la semana completa. Consulta otras fechas en el calendario.</p>
  </section>;
}
