import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export type Feature = { title: string; description: string; icon: LucideIcon };

export default function FeatureGrid({ title, description, features }: { title: string; description: string; features: Feature[] }) {
  return (
    <section className="py-12 md:py-16">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-dncer-text-secondary">{description}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ title: featureTitle, description: featureDescription, icon: Icon }) => (
          <Card key={featureTitle} className="bg-dncer-surface text-dncer-text shadow-none ring-dncer-border">
            <CardContent>
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-dncer-primary-soft text-dncer-primary-ink"><Icon size={23} /></span>
              <h3 className="mt-5 text-lg font-semibold">{featureTitle}</h3>
              <p className="mt-3 text-sm leading-6 text-dncer-text-secondary">{featureDescription}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

