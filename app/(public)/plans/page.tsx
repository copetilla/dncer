import type { Metadata } from "next";
import PageIntro from "@/components/marketing/PageIntro";
import PlanCards from "@/components/marketing/PlanCards";
import ActionBanner from "@/components/marketing/ActionBanner";

export const metadata: Metadata = { title: "Planes y precios | dncer" };

export default function page() {
  return (
    <main>
      <PageIntro eyebrow="PLANES DNCER" title="Un plan para tu próximo paso." description="Una propuesta para proyectos independientes, academias y organizaciones. Elige el espacio que mejor acompañe a tu comunidad." />
      <p className="mt-6 rounded-2xl border border-dncer-border bg-dncer-surface px-5 py-4 text-sm leading-6 text-dncer-text-secondary">Vista previa: nombres, precios y prestaciones provisionales para revisar la propuesta. Las herramientas están en desarrollo; no se realizan cobros ni suscripciones desde esta página.</p>
      <PlanCards />
      <ActionBanner title="¿Tu comunidad necesita algo distinto?" description="Las organizaciones con necesidades especiales también tienen su lugar. Cuéntanos tu idea." href="/contacto?tema=Plan%20personalizado" label="Hablemos de tu proyecto" />
    </main>
  );
}
