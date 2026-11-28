import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { eventCategories } from "@/lib/event-categories";
import type { DiscoveryFilters } from "@/components/dance/discovery-types";

export default function EventSearchForm({ filters }: { filters: DiscoveryFilters }) {
  const inputClass = "mt-2 h-11 rounded-xl border-dncer-border bg-dncer-surface text-dncer-text placeholder:text-dncer-text-muted focus-visible:ring-dncer-primary/30";
  return (
    <form action="/events" className="mt-8 grid gap-4 rounded-3xl border border-dncer-border bg-dncer-surface p-5 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto] lg:items-end">
      <div><Label htmlFor="event-query">Evento o estilo</Label><Input id="event-query" name="q" defaultValue={filters.q} placeholder="¿Qué quieres bailar?" maxLength={120} className={inputClass} /></div>
      <div><Label htmlFor="event-city">Ciudad o lugar</Label><Input id="event-city" name="destination" defaultValue={filters.destination} placeholder="San José, Heredia…" maxLength={120} className={inputClass} /></div>
      <div><Label htmlFor="event-date">Fecha</Label><Input id="event-date" name="date" type="date" defaultValue={filters.date} className={`${inputClass} dark:[color-scheme:dark]`} /></div>
      <div>
        <Label htmlFor="event-type">Tipo de evento</Label>
        <select id="event-type" name="category" defaultValue={filters.category ?? ""} className={`${inputClass} w-full px-3 text-sm`}>
          <option value="">Todos los tipos</option>
          {eventCategories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
        </select>
      </div>
      <Button type="submit" className="h-11 bg-dncer-primary px-5 text-dncer-primary-foreground hover:bg-dncer-primary-hover"><Search size={17} />Buscar</Button>
      <Link href="/events" className="w-fit text-xs text-dncer-text-secondary underline underline-offset-4 sm:col-span-2 lg:col-span-5">Limpiar filtros</Link>
    </form>
  );
}

