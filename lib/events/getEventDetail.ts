import "server-only";
import { createClient } from "@/lib/supabase/server";
import { demoEvents } from "@/lib/demo-events";
import type { EventDetailData, EventSession } from "@/types/event-detail";

const labels: Record<string, string> = { open_class: "Clase abierta", workshop: "Workshop", festival: "Festival", battle: "Batalla", competition: "Competencia", cypher: "Cypher", party: "Social", audition: "Audición", show: "Show", other: "Evento" };

export async function getEventDetail(id: string): Promise<EventDetailData | null> {
  const demo = demoEvents.find((event) => event.id === id);
  if (demo) return {
    id: demo.id, title: demo.title, description: "Un espacio para conectar con la comunidad, disfrutar la música y compartir tu pasión por el baile. Ven con tu crew o encuentra nuevas personas en la pista.",
    category: demo.categoryLabel, style: demo.style, image: demo.image, organizer: "Comunidad dncer", isDemo: true,
    sessions: (demo.id === "demo-festival" ? ["2026-11-22T14:00:00", "2026-11-22T16:00:00", "2026-11-22T18:00:00"] : [demo.date]).map((date, index) => ({
      id: `${demo.id}-${index}`, starts_at: `${date}-06:00`, ends_at: null,
      status: "scheduled", location_name: demo.location, location_address: null,
      google_maps_url: null, capacity: null, price: demo.price, currency: demo.currency,
      access_type: demo.id === "demo-festival" ? "ticket" : "reservation",
    })),
  };
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return null;
  const supabase = await createClient();
  const { data: event, error } = await supabase.from("events").select("id,title,description,type,style,cover_image_url,organization_id").eq("id", id).eq("status", "published").maybeSingle();
  if (error) throw new Error("No se pudo consultar el evento.");
  if (!event) return null;
  const [sessionResult, organizationResult] = await Promise.all([
    supabase.from("event_sessions").select("id,starts_at,ends_at,status,location_id,location_name,location_address,google_maps_url,capacity,price,currency,access_type").eq("event_id", id).order("starts_at"),
    event.organization_id ? supabase.from("organizations").select("name").eq("id", event.organization_id).maybeSingle() : Promise.resolve({ data: null, error: null }),
  ]);
  if (sessionResult.error || organizationResult.error) throw new Error("No se pudieron consultar los detalles del evento.");
  const sessions: EventSession[] = sessionResult.data ?? [];
  const locationIds = [...new Set(sessions.flatMap((session) => session.location_id ? [session.location_id] : []))];
  if (locationIds.length) {
    const { data: locations, error: locationError } = await supabase.from("locations").select("id,name,address,google_maps_url").in("id", locationIds);
    if (locationError) throw new Error("No se pudieron consultar las sedes.");
    for (const session of sessions) {
      const location = locations?.find((item) => item.id === session.location_id);
      if (location) Object.assign(session, { location_name: location.name, location_address: location.address, google_maps_url: location.google_maps_url });
    }
  }
  return { id: event.id, title: event.title, description: event.description, category: labels[event.type] ?? "Evento", style: event.style?.replaceAll("_", " ") ?? "Todos los estilos", image: event.cover_image_url, organizer: organizationResult.data?.name ?? "Organizador independiente", isDemo: false, sessions };
}
