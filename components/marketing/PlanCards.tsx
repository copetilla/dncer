import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { platformPlans } from "@/lib/marketing-content";

export default function PlanCards() {
  return (
    <section aria-label="Planes de dncer" className="grid items-stretch gap-5 py-10 lg:grid-cols-3">
      {platformPlans.map((plan) => (
        <Card key={plan.name} className={`relative text-dncer-text shadow-none ${plan.featured ? "bg-dncer-primary-soft ring-2 ring-dncer-primary" : "bg-dncer-surface ring-dncer-border"}`}>
          <CardContent className="flex h-full flex-col">
            <div className="flex min-h-6 items-center justify-between gap-2">
              <p className="text-xs font-semibold text-dncer-text-secondary">{plan.audience}</p>
              {plan.featured && <Badge className="bg-dncer-primary text-dncer-primary-foreground">Para crecer</Badge>}
            </div>
            <h2 className="mt-5 text-2xl font-bold tracking-tight">{plan.name}</h2>
            <p className="mt-3 min-h-16 text-sm leading-6 text-dncer-text-secondary">{plan.description}</p>
            <p className="mt-6 text-4xl font-extrabold tracking-tight">
              {new Intl.NumberFormat("es-CR", { style: "currency", currency: "CRC", maximumFractionDigits: 0 }).format(plan.price)}
              <span className="ml-2 text-sm font-normal tracking-normal text-dncer-text-secondary">/ mes</span>
            </p>
            <p className="mt-2 text-xs text-dncer-text-secondary">Precio de ejemplo · Sin contratación activa</p>
            <ul className="mt-6 mb-8 space-y-4 border-t border-dncer-border pt-6">
              {plan.features.map((feature) => <li key={feature} className="flex items-start gap-3 text-sm"><Check size={17} className="mt-0.5 shrink-0 text-dncer-primary-ink" />{feature}</li>)}
            </ul>
            <Link href={`/contacto?tema=${encodeURIComponent(plan.name)}`} className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-dncer-primary px-5 py-3 text-sm font-semibold text-dncer-primary-foreground hover:bg-dncer-primary-hover">
              Me interesa<ArrowUpRight size={17} />
            </Link>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

