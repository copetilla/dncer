import { notFound } from "next/navigation";
import { Suspense } from "react";
import Navbar from "@/components/navbar/Navbar";
import EventDetail from "@/components/events/detail/EventDetail";
import { getEventDetail } from "@/lib/events/getEventDetail";

export default async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getEventDetail(id);
  if (!event) notFound();
  return (
    <div className="min-h-screen bg-dncer-background text-dncer-text">
      <div className="mx-auto max-w-[1440px] px-4 pt-3 md:px-8">
        <Suspense fallback={<div className="h-16" />}>
          <Navbar />
        </Suspense>
        <EventDetail event={event} />
      </div>
    </div>
  );
}
