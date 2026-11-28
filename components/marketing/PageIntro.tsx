import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
};

export default function PageIntro({ eyebrow, title, description, action, secondaryAction }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden rounded-lg bg-dncer-secondary-soft px-6 py-12 md:px-12 md:py-16">
      <div className="relative max-w-3xl">
        <p className="flex items-center gap-2 text-[10px] font-bold tracking-[.25em] text-dncer-text-secondary">
          <span className="size-2 rounded-full bg-dncer-primary" />{eyebrow}
        </p>
        <h1 className="mt-6 text-4xl leading-[1.04] font-black uppercase tracking-[-.055em] md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-dncer-text-secondary">{description}</p>
        {action && (
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href={action.href} className="inline-flex items-center gap-3 rounded-full bg-dncer-primary px-6 py-3 text-sm font-semibold text-dncer-primary-foreground hover:bg-dncer-primary-hover">
              {action.label}<ArrowUpRight size={18} />
            </Link>
            {secondaryAction && <Link href={secondaryAction.href} className="text-sm font-medium underline underline-offset-4">{secondaryAction.label}</Link>}
          </div>
        )}
      </div>
    </section>
  );
}


