import Image from "next/image";
import type { EventDetailData } from "@/types/event-detail";

export default function EventHero({ event }: { event: EventDetailData }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-[28px] border border-dncer-border bg-dncer-secondary-soft md:rounded-[32px]">
      {event.image ? (
        <Image
          src={event.image}
          alt={`Afiche de ${event.title}`}
          fill
          unoptimized={!event.image.startsWith("/")}
          preload
          sizes="(min-width: 1440px) 640px, (min-width: 1024px) 48vw, 100vw"
          className="object-contain"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-8xl font-black tracking-tighter text-dncer-primary-ink/30">dncer</div>
      )}
    </div>
  );
}

