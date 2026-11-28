import { Music2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function EventOrganizerCard({ name, isDemo }: { name: string; isDemo: boolean }) {
  return (
    <Card className="bg-dncer-surface text-dncer-text shadow-none ring-dncer-border">
      <CardContent>
        <p className="text-xs font-bold tracking-widest text-dncer-text-secondary">ORGANIZADO POR</p>
        <div className="mt-5 flex items-center gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-dncer-secondary-soft">
            <Music2 size={23} />
          </span>
          <p className="break-words font-semibold">{name}</p>
        </div>
        <p className="mt-5 text-sm leading-6 text-dncer-text-secondary">
          {isDemo ? "Una muestra de lo que podrás descubrir en dncer." : "Consulta las fechas, la ubicación y las condiciones de cada sesión antes de asistir."}
        </p>
        <p className="mt-5 border-t border-dncer-border pt-4 text-xs leading-5 text-dncer-text-secondary">
          {isDemo ? "Los datos de este evento son ficticios." : "Las reservas y la compra de entradas aún no están disponibles en dncer."}
        </p>
      </CardContent>
    </Card>
  );
}
