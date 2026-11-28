import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

export type DiscoveryEvent = {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  categoryLabel: string;
  style: string;
  image: string;
  price: number;
  currency: string;
};

export default function DiscoveryEventCard({ event }: { event: DiscoveryEvent }) {
  const date = new Date(`${event.date.slice(0, 10)}T12:00:00Z`);
  return (
    <article className="group relative min-w-0 snap-start">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-dncer-surface-secondary">
        <Image src={event.image} alt="" fill sizes="(min-width: 1280px) 23vw, (min-width: 768px) 30vw, 240px" className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute top-3 left-3 bg-dncer-accent px-3 py-2 text-[10px] font-extrabold text-dncer-ink uppercase rounded-3xl">{event.categoryLabel}</span>
        <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-dncer-surface text-dncer-text transition-transform group-hover:-rotate-45"><ArrowUpRight size={20} /></span>
      </div>
      <time dateTime={event.date} className="mt-4 block text-xs font-bold text-dncer-text-secondary uppercase">{new Intl.DateTimeFormat("es-CR", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(date)}</time>
      <h3 className="mt-2 text-xl leading-tight font-extrabold tracking-tight"><Link href={`/events/${encodeURIComponent(event.id)}`} className="after:absolute after:inset-0">{event.title}</Link></h3>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-dncer-text-secondary"><MapPin size={13} />{event.location} · {event.style}</p>
      <p className="mt-3 text-sm font-bold">{event.price === 0 ? "Gratis" : new Intl.NumberFormat("es-CR", { style: "currency", currency: event.currency, maximumFractionDigits: 0 }).format(event.price)}</p>
    </article>
  );
}

