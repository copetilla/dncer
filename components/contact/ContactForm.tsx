"use client";

import { useState, type FormEvent } from "react";
import { Copy, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactForm({ initialTopic, recipient }: { initialTopic: string; recipient?: string }) {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [status, setStatus] = useState("");
  const fieldClass = "mt-2 h-11 rounded-xl border-dncer-border bg-dncer-surface text-dncer-text focus-visible:ring-dncer-primary/30";

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const topic = String(fields.get("topic") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    if (!name || !email || !topic || !message) {
      setStatus("Completa los campos con tu información antes de preparar el mensaje.");
      return;
    }
    setDraft({ subject: `Consulta dncer: ${topic}`, body: `Hola, equipo dncer.\n\n${message}\n\nNombre: ${name}\nCorreo: ${email}` });
    setStatus("Mensaje preparado. Aún no se ha enviado.");
  }

  async function copy() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`);
      setStatus("Mensaje copiado. Aún no se ha enviado.");
    } catch {
      setStatus("No se pudo copiar automáticamente. Selecciona el texto del mensaje para copiarlo.");
    }
  }

  return (
    <Card className="bg-dncer-surface text-dncer-text shadow-none ring-dncer-border">
      <CardContent>
        <h2 className="text-2xl font-bold tracking-tight">Cuéntanos tu idea.</h2>
        <p className="mt-3 text-sm leading-6 text-dncer-text-secondary">
          {recipient ? "Prepara tu mensaje y ábrelo en tu aplicación de correo para enviarlo." : "Vista previa del contacto: puedes preparar y copiar tu mensaje. El canal de envío estará disponible próximamente."}
        </p>
        <form onSubmit={prepare} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div><Label htmlFor="contact-name">Tu nombre</Label><Input id="contact-name" name="name" autoComplete="name" required maxLength={100} className={fieldClass} /></div>
            <div><Label htmlFor="contact-email">Tu correo</Label><Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} className={fieldClass} /></div>
          </div>
          <div><Label htmlFor="contact-topic">¿De qué hablamos?</Label><Input id="contact-topic" name="topic" defaultValue={initialTopic} placeholder="Tu academia, un evento, planes…" required maxLength={120} className={fieldClass} /></div>
          <div>
            <Label htmlFor="contact-message">Tu mensaje</Label>
            <textarea id="contact-message" name="message" required maxLength={3000} rows={6} placeholder="Cuéntanos un poco sobre tu proyecto." className="mt-2 w-full resize-y rounded-2xl border border-dncer-border bg-dncer-surface p-4 text-sm text-dncer-text placeholder:text-dncer-text-muted" />
          </div>
          <p className="text-xs leading-5 text-dncer-text-secondary">Tus datos se usan para preparar este mensaje en tu navegador. No se guardan en dncer.</p>
          <Button type="submit" className="h-11 bg-dncer-primary px-6 text-dncer-primary-foreground hover:bg-dncer-primary-hover"><Mail size={17} />Preparar mensaje</Button>
        </form>
        {draft && (
          <section className="mt-6 rounded-2xl bg-dncer-primary-soft p-5" aria-label="Mensaje preparado">
            <h3 className="font-semibold">{draft.subject}</h3>
            <p className="mt-4 whitespace-pre-line break-words text-sm leading-6">{draft.body}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button type="button" onClick={copy} variant="outline" className="border-dncer-border bg-dncer-surface text-dncer-text"><Copy size={16} />Copiar mensaje</Button>
              {recipient && <a href={`mailto:${recipient}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`} className="rounded-full bg-dncer-primary px-5 py-2 text-sm text-dncer-primary-foreground">Abrir correo</a>}
            </div>
          </section>
        )}
        <p role="status" aria-live="polite" className="mt-4 text-sm text-dncer-text-secondary">{status}</p>
      </CardContent>
    </Card>
  );
}

