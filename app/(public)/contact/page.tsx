import type { Metadata } from "next";
import PageIntro from "@/components/marketing/PageIntro";
import ContactForm from "@/components/contact/ContactForm";
import ContactDetails from "@/components/contact/ContactDetails";

export const metadata: Metadata = { title: "Contacto | dncer" };

export default async function page({ searchParams }: { searchParams: Promise<{ tema?: string | string[] }> }) {
  const params = await searchParams;
  const topic = typeof params.tema === "string" ? params.tema.slice(0, 120) : "";
  const configuredEmail = process.env.DNCER_CONTACT_EMAIL;
  const email = configuredEmail && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(configuredEmail) ? configuredEmail : undefined;
  return (
    <main>
      <PageIntro eyebrow="HABLEMOS" title="Tu próximo movimiento empieza aquí." description="Estamos cerca de la comunidad que queremos construir. Cuéntanos qué tienes en mente y hagamos espacio para tu idea." />
      <div className="grid items-start gap-8 py-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ContactForm key={topic} initialTopic={topic} recipient={email} />
        <ContactDetails email={email} />
      </div>
    </main>
  );
}
