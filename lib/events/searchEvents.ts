import type { DiscoveryFilters } from "@/components/dance/discovery-types";
import type { DiscoveryEvent } from "@/components/dance/discovery-event-card";
import { eventCategories } from "@/lib/event-categories";

export type EventSearchParams = Record<string, string | string[] | undefined>;

export function parseEventFilters(params: EventSearchParams): DiscoveryFilters {
  const value = (key: string) => typeof params[key] === "string" ? params[key].trim().slice(0, 120) : undefined;
  const category = value("category");
  const date = value("date");
  return {
    q: value("q"), destination: value("destination"),
    category: eventCategories.some((item) => item.value === category) ? category : undefined,
    date: date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined,
  };
}

export function searchEvents(events: DiscoveryEvent[], filters: DiscoveryFilters) {
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return events.filter((event) =>
    (!filters.category || event.category === filters.category) &&
    (!filters.q || normalize(`${event.title} ${event.style}`).includes(normalize(filters.q))) &&
    (!filters.destination || normalize(event.location).includes(normalize(filters.destination))) &&
    (!filters.date || event.date.slice(0, 10) === filters.date)
  );
}
