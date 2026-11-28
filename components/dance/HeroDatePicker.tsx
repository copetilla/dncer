"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { es } from "react-day-picker/locale";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function parseDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) || formatDate(date) !== value ? undefined : date;
}

function formatDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function HeroDatePicker({ initialDate }: { initialDate?: string }) {
  const [date, setDate] = useState<Date | undefined>(() => parseDate(initialDate));
  const [open, setOpen] = useState(false);

  return (
    <>
      <input type="hidden" name="date" value={date ? formatDate(date) : ""} />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          type="button"
          aria-label={`¿Cuándo? ${date ? date.toLocaleDateString("es-CR") : "Elegir fecha"}`}
          className="flex min-w-0 cursor-pointer items-center gap-3 rounded-md bg-transparent text-left outline-none focus-visible:ring-2 focus-visible:ring-dncer-primary/40 md:px-3"
        >
          <CalendarDays size={21} className="shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-semibold">¿Cuándo?</span>
            <span className="mt-2 flex items-center justify-between gap-2 text-xs text-dncer-text-secondary">
              <span className="truncate">{date ? date.toLocaleDateString("es-CR", { day: "2-digit", month: "short", year: "numeric" }) : "Elegir fecha"}</span>
              {/* <ChevronDown size={14} className="shrink-0" /> */}
            </span>
          </span>
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={12} className="w-auto max-w-[calc(100vw-2rem)] rounded-2xl border border-dncer-border bg-dncer-surface p-2 text-dncer-text shadow-xl [--primary:var(--dncer-primary)] [--primary-foreground:var(--dncer-primary-foreground)] [--accent:var(--dncer-primary-soft)] [--accent-foreground:var(--dncer-text)] [--muted-foreground:var(--dncer-text-secondary)]">
          <Calendar
            mode="single"
            locale={es}
            selected={date}
            defaultMonth={date}
            onSelect={(selected) => {
              setDate(selected);
              setOpen(false);
            }}
            className="bg-transparent"
          />
          <button type="button" onClick={() => { setDate(undefined); setOpen(false); }} className="w-full cursor-pointer rounded-xl px-3 py-2 text-xs font-medium text-dncer-primary-ink outline-none hover:bg-dncer-primary-soft focus-visible:ring-2 focus-visible:ring-dncer-primary">
            Cualquier fecha
          </button>
        </PopoverContent>
      </Popover>
    </>
  );
}

