import { MapPin, Music2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import HeroDatePicker from "./HeroDatePicker";
import type { DiscoveryFilters } from "./discovery-types";

export default function HeroSearchBar({ filters }: { filters: DiscoveryFilters }) {
  return (
    <form action="/events" className="grid gap-4 rounded-lg border border-dncer-border/60 bg-dncer-surface/95 p-5  sm:grid-cols-[1fr_1fr] md:grid-cols-[1fr_1fr_1fr_58px] md:items-center md:gap-0 md:p-4">
      {filters.category && <input type="hidden" name="category" value={filters.category} />}
      <label className="flex min-w-0 items-center gap-3 md:border-r md:border-dncer-border md:px-3">
        <MapPin size={21} className="shrink-0" />
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold">¿Dónde bailamos?</span>
          <Input name="destination" defaultValue={filters.destination} placeholder="Ciudad o lugar" className="mt-2 h-auto w-full min-w-0 border-0 bg-transparent p-0 text-xs text-dncer-text-secondary placeholder:text-dncer-text-muted focus-visible:ring-0" />
        </span>
      </label>
      <label className="flex min-w-0 items-center gap-3 md:border-r md:border-dncer-border md:px-3">
        <Music2 size={21} className="shrink-0" />
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold">¿Qué quieres bailar?</span>
          <Input name="q" defaultValue={filters.q} placeholder="Evento o estilo" className="mt-2 h-auto w-full min-w-0 border-0 bg-transparent p-0 text-lg text-dncer-text-secondary placeholder:text-dncer-text-muted focus-visible:ring-0" />
        </span>
      </label>
      <HeroDatePicker key={filters.date ?? ""} initialDate={filters.date} />
      <button type="submit" aria-label="Buscar eventos" className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-dncer-text text-dncer-background transition-transform hover:scale-105 md:size-[58px] dark:bg-dncer-primary dark:text-dncer-background"><Search size={24} /><span className="text-sm md:hidden">Buscar</span></button>
    </form>
  );
}

