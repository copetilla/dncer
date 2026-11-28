import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ActionBanner({ title, description, href, label }: { title: string; description: string; href: string; label: string }) {
  return (
    <section className="mb-12 flex flex-col justify-between gap-6 rounded-lg bg-dncer-primary-soft p-7 md:flex-row md:items-center md:p-10">
      <div><h2 className="text-2xl font-bold tracking-tight">{title}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-dncer-text-secondary">{description}</p></div>
      <Link href={href} className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-dncer-primary px-6 py-3 text-sm font-semibold text-dncer-primary-foreground hover:bg-dncer-primary-hover md:self-auto">
        {label}<ArrowUpRight size={18} />
      </Link>
    </section>
  );
}


