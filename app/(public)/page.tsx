import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Search, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

type Session = {
  id: string; starts_at: string; price: number; currency: string;
  location_name: string | null; location_address: string | null;
  events: { id: string; title: string; style: string | null; cover_image_url: string | null };
  locations: { name: string; address: string } | null;
};

export default async function Home({ searchParams }: {
  searchParams: Promise<{ q?: string; destination?: string; date?: string }>;
}) {
  const filters = await searchParams;
  const supabase = await createClient();
  const { data, error } = await supabase.from("event_sessions")
    .select("id, starts_at, price, currency, location_name, location_address, events!inner(id, title, style, cover_image_url, status), locations(name, address)")
    .eq("status", "scheduled").eq("events.status", "published")
    .gte("starts_at", new Date().toISOString()).order("starts_at");
  const sessions = (data as unknown as Session[] | null) ?? [];
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const results = sessions.filter((session) => {
    const text = normalize(`${session.events.title} ${session.events.style ?? ""}`);
    const location = normalize(`${session.locations?.name ?? session.location_name ?? ""} ${session.locations?.address ?? session.location_address ?? ""}`);
    return (!filters.q || text.includes(normalize(filters.q))) &&
      (!filters.destination || location.includes(normalize(filters.destination))) &&
      (!filters.date || session.starts_at.slice(0, 10) === filters.date);
  });

  return (
    <main>
      <section className="discovery-hero" aria-labelledby="hero-title">
        <div className="discovery-photo"><Image src="/dancer.jpg" alt="Bailarín en una batalla rodeado de la comunidad" fill priority sizes="(max-width: 760px) 100vw, 60vw" /></div>
        <div className="discovery-copy">
          <p className="discovery-eyebrow"><span /> TU PRÓXIMO MOVIMIENTO</p>
          <h1 id="hero-title">Encuentra tu<br />lugar para<br /><span>bailar.</span></h1>
          <p>Una clase. Una nueva ciudad. Tu próxima comunidad.<br className="hidden md:block" /> Todo empieza con las ganas de moverte.</p>
        </div>
        <a className="discovery-stamp" href="#eventos" aria-label="Descubrir eventos"><span>KEEP MOVING</span><ArrowUpRight size={35} /><span>KEEP DANCING</span></a>
        <div className="discovery-search-wrap">
          <div className="discovery-search-tab">Encuentra tu próxima experiencia <ArrowUpRight size={15} /></div>
          <form action="/#eventos" className="discovery-search">
            <label><span>¿Dónde bailamos?</span><input name="destination" defaultValue={filters.destination} placeholder="Ciudad o lugar" /></label>
            <label><span>¿Qué quieres bailar?</span><input name="q" defaultValue={filters.q} placeholder="Evento o estilo" /></label>
            <label><span>¿Cuándo?</span><input aria-label="Fecha" type="date" name="date" defaultValue={filters.date} /></label>
            <button type="submit" aria-label="Buscar eventos"><Search size={23} /></button>
          </form>
        </div>
        <div className="discovery-bottom"><span>Clases abiertas</span><span>Workshops</span><span>Batallas & festivales</span><a href="#eventos" aria-label="Ver eventos"><ArrowDown size={20} /></a></div>
      </section>

      <section id="eventos" className="discovery-section">
        <div className="discovery-section-heading"><div><p className="discovery-eyebrow">SAL DE LA RUTINA</p><h2>Tu próxima pista.</h2></div><Link href="/#eventos">Ver todos los eventos <ArrowUpRight size={18} /></Link></div>
        <div className="discovery-event-grid">
          {results.map((session) => <article key={session.id} className="discovery-event">
            <div className="discovery-event-image" style={{ backgroundImage: `url(${JSON.stringify(session.events.cover_image_url || "/dancer.jpg")})` }}><span>{session.events.style?.replaceAll("_", " ") ?? "Todos los estilos"}</span></div>
            <div className="discovery-event-meta"><span>{new Intl.DateTimeFormat("es", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(session.starts_at))}</span><span>{new Intl.NumberFormat("es", { style: "currency", currency: session.currency, currencyDisplay: "code" }).format(session.price)}</span></div>
            <h3>{session.events.title}</h3><p><MapPin size={14} />{session.locations?.name ?? session.location_name ?? "Ubicación por confirmar"}</p>
          </article>)}
        </div>
        {error ? <p className="discovery-empty" role="status">No pudimos cargar los eventos. Inténtalo de nuevo en unos momentos.</p> : results.length === 0 ? <div className="discovery-empty"><p>{filters.q || filters.destination || filters.date ? "No hay eventos con estos filtros." : "Los próximos encuentros aparecerán aquí."}</p><Link href="/#eventos">Ver todos los eventos →</Link></div> : null}
      </section>
      <section id="academias" className="discovery-academies"><div><p className="discovery-eyebrow">ESPACIO PARA TU COMUNIDAD</p><h2>Tú enseñas.<br />dncer te acompaña.</h2></div><div><p>Clases, instructores, alumnos y membresías. Un mismo lugar para organizar el día a día de tu academia.</p><a href="#planes">Conoce los planes <ArrowUpRight size={18} /></a></div></section>
      <section id="planes" className="discovery-section"><p className="discovery-eyebrow">PARA ACADEMIAS</p><h2>Un lugar para crecer.</h2><p className="mt-5 text-neutral-600">Próximamente podrás conocer los planes de gestión y sus precios aquí.</p></section>
      <footer id="contacto" className="discovery-footer"><Link href="/" className="discovery-logo">dncer<span>®</span></Link><p>El movimiento nos conecta.</p><Link href="/register">Únete a la comunidad <ArrowUpRight size={16} /></Link></footer>
    </main>
  );
}
