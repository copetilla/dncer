import type { Metadata } from "next";
import PageIntro from "@/components/marketing/PageIntro";
import FeatureGrid from "@/components/marketing/FeatureGrid";
import ActionBanner from "@/components/marketing/ActionBanner";
import { academyFeatures } from "@/lib/marketing-content";

export const metadata: Metadata = { title: "Soluciones para academias | dncer" };

export default function page() {
  return (
    <main>
      <PageIntro eyebrow="PARA ACADEMIAS" title="Tú enseñas. Tu comunidad crece." description="Estamos construyendo un espacio para conectar la agenda, el equipo y los alumnos de tu academia. Más tiempo para enseñar y compartir el movimiento." action={{ label: "Conoce los planes", href: "/planes" }} secondaryAction={{ label: "Hablemos de tu academia", href: "/contacto?tema=Academias" }} />
      <FeatureGrid title="Todo empieza en tu academia." description="Estas son las soluciones que estamos desarrollando para acompañar su día a día. Su disponibilidad se anunciará con el lanzamiento." features={academyFeatures} />
      <ActionBanner title="Cada academia tiene su propio ritmo." description="Cuéntanos cómo trabajas y qué necesita tu comunidad." href="/contacto?tema=Academias" label="Conversemos" />
    </main>
  );
}
