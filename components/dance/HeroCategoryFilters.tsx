import Link from "next/link";
import { GraduationCap, Sparkles, Star, Trophy, Users } from "lucide-react";
import type { DiscoveryFilters } from "./discovery-types";

const categories = [
  { value: "open_class", label: "Clases abiertas", icon: Sparkles },
  { value: "workshop", label: "Workshops", icon: GraduationCap },
  { value: "battle", label: "Batallas", icon: Trophy },
  { value: "party", label: "Sociales / Fiestas", icon: Users },
  { value: "show", label: "Shows", icon: Star },
];

export default function HeroCategoryFilters({ filters }: { filters: DiscoveryFilters }) {
  return (
    <div aria-label="Tipos de evento" className="mt-4 flex flex-wrap gap-2">
      {categories.map(({ value, label, icon: Icon }) => {
        const active = filters.category === value;
        const params = new URLSearchParams();
        if (filters.q) params.set("q", filters.q);
        if (filters.destination) params.set("destination", filters.destination);
        if (filters.date) params.set("date", filters.date);
        if (!active) params.set("category", value);
        return <Link key={value} href={`/events?${params}`} aria-current={active ? "true" : undefined} className={`flex items-center gap-2 rounded-full border px-3 py-3 text-[10px] font-medium transition-colors xl:px-4 ${active ? "border-transparent bg-dncer-text text-dncer-background dark:bg-dncer-primary dark:text-dncer-primary-foreground" : "border-dncer-border/50 bg-dncer-surface/65 hover:bg-dncer-surface"}`}><Icon size={17} />{label}</Link>;
      })}
    </div>
  );
}

