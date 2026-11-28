import DiscoveryHero, { type DiscoveryFilters } from "@/components/dance/discovery-hero";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DiscoveryEventSection from "@/components/dance/discovery-event-section";
import { demoEvents } from "@/lib/demo-events";

export default async function Home({ searchParams }: {
  searchParams: Promise<DiscoveryFilters>;
}) {
  const filters = await searchParams;
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const results = demoEvents.filter((event) => {
    const categoryMatches = !filters.category || (filters.category === "battle"
      ? ["battle", "festival", "competition", "cypher"].includes(event.category)
      : event.category === filters.category);
    return categoryMatches &&
      (!filters.q || normalize(`${event.title} ${event.style}`).includes(normalize(filters.q))) &&
      (!filters.destination || normalize(event.location).includes(normalize(filters.destination))) &&
      (!filters.date || event.date.slice(0, 10) === filters.date);
  });
  return (
    <main>
      <DiscoveryHero filters={filters} />

      <DiscoveryEventSection events={results} />
      <section id="academias" className="grid overflow-hidden rounded-lg bg-dncer-accent text-dncer-ink md:grid-cols-2">
        <div className="px-6 py-10 md:p-12"><p className="text-xs font-bold tracking-[.18em] uppercase">Detrás de cada movimiento</p><h2 className="mt-6 text-5xl leading-[.95] font-black tracking-[-.06em] uppercase md:text-7xl">Tú creas<br />la escena.</h2></div>
        <div className="flex flex-col items-start justify-center px-6 pb-10 md:p-12"><p className="max-w-md text-lg leading-relaxed">Una academia, un crew o una idea que merece su propia pista. Hagamos espacio para tu comunidad.</p><Link href="/academias" className="mt-7 inline-flex items-center gap-6 rounded-full bg-dncer-ink px-6 py-4 text-xs font-bold text-dncer-stage-text uppercase">Conoce dncer para academias <ArrowUpRight size={20} /></Link></div>
      </section>
      <section id="planes" className="flex flex-wrap items-center justify-between gap-6 border-b border-dncer-border py-12 md:py-16"><div><p className="text-xs font-bold tracking-[.18em] text-dncer-text-secondary uppercase">Crece a tu ritmo</p><h2 className="mt-4 text-3xl font-black tracking-tight uppercase md:text-5xl">Un lugar para lo que viene.</h2></div><Link href="/planes" className="inline-flex items-center gap-5 border-b border-dncer-text pb-2 text-xs font-bold uppercase">Explorar planes <ArrowUpRight size={20} /></Link></section>
    </main>
  );
}
