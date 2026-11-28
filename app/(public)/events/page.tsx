import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageIntro from "@/components/marketing/PageIntro";
import FeatureGrid from "@/components/marketing/FeatureGrid";
import ActionBanner from "@/components/marketing/ActionBanner";
import { organizerFeatures } from "@/lib/marketing-content";
import { eventCategories } from "@/lib/event-categories";

export const metadata: Metadata = { title: "Eventos para organizadores | dncer" };

export default function page() {
  return (
    <main>
      <PageIntro eyebrow="PARA ORGANIZADORES" title="Tu idea. Tu gente. Tu evento." description="Desde una clase abierta hasta un festival: un lugar para darle identidad a tu encuentro y conectar con quienes quieren ser parte." action={{ label: "Hablemos de tu evento", href: "/contacto?tema=Organizar%20un%20evento" }} secondaryAction={{ label: "Buscar eventos para asistir", href: "/events" }} />
      <FeatureGrid title="De la idea a la pista." description="Así estamos diseñando las herramientas para organizadores. Las funciones de gestión, venta y asistencia están en desarrollo." features={organizerFeatures} />
      <section className="pb-12">
        <h2 className="text-3xl font-bold tracking-tight">Hay espacio para cada formato.</h2>
        <p className="mt-3 text-dncer-text-secondary">Todos los tipos de eventos que encontrarás en dncer.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {eventCategories.map((category, index) => (
            <Link key={category.value} href={`/events?category=${category.value}`} className="group rounded-3xl border border-dncer-border bg-dncer-surface p-5 transition-colors hover:bg-dncer-primary-soft">
              <div className="flex items-center justify-between text-dncer-primary-ink"><span className="text-xs font-semibold">{String(index + 1).padStart(2, "0")}</span><ArrowUpRight size={18} /></div>
              <h3 className="mt-5 font-semibold">{category.label}</h3>
              <p className="mt-3 text-xs leading-5 text-dncer-text-secondary">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <ActionBanner title="El próximo encuentro empieza contigo." description="Cuéntanos qué quieres organizar y construyamos la experiencia que necesita tu comunidad." href="/contacto?tema=Organizar%20un%20evento" label="Hablemos" />
    </main>
  );
}

