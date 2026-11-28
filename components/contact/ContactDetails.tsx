import { Mail, MessageCircle, Sparkles } from "lucide-react";

export default function ContactDetails({ email }: { email?: string }) {
  return (
    <aside className="space-y-5">
      <div className="rounded-3xl bg-dncer-secondary-soft p-7">
        <MessageCircle size={28} className="text-dncer-primary-ink" />
        <h2 className="mt-5 text-2xl font-bold tracking-tight">Todo empieza con una conversación.</h2>
        <p className="mt-4 text-sm leading-6 text-dncer-text-secondary">Una academia, un próximo encuentro, una colaboración o una pregunta. Nos gustaría conocer tu proyecto.</p>
      </div>
      <div className="rounded-3xl border border-dncer-border bg-dncer-surface p-7">
        <div className="flex items-center gap-3"><Mail size={20} className="text-dncer-primary-ink" /><h3 className="font-semibold">Correo de contacto</h3></div>
        {email ? <a href={`mailto:${email}`} className="mt-4 block break-all text-sm text-dncer-primary-ink underline underline-offset-4">{email}</a> : <><p className="mt-4 break-all text-sm">contacto@dncer.example</p><p className="mt-2 text-xs leading-5 text-dncer-text-secondary">Dirección ficticia de ejemplo. El correo real está pendiente de confirmar.</p></>}
      </div>
      <div className="flex items-start gap-3 px-2 text-sm leading-6 text-dncer-text-secondary"><Sparkles size={20} className="mt-1 shrink-0 text-dncer-primary-ink" /><p>¿Estás explorando un plan? Puedes empezar por contarnos cuántas sedes tiene tu academia y qué tipos de eventos organizas.</p></div>
    </aside>
  );
}

