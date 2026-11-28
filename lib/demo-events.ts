import type { DiscoveryEvent } from "@/components/dance/discovery-event-card";

// Datos ficticios para revisar el diseño. No representan eventos reservables.
export const demoEvents: DiscoveryEvent[] = [
  { id: "demo-hiphop", title: "Workshop de Hip Hop", date: "2026-10-25T18:00:00", location: "San José", category: "workshop", categoryLabel: "Workshop", style: "Hip Hop", image: "/images/dncer-hero-v2.png", price: 8000, currency: "CRC" },
  { id: "demo-salsa", title: "Social de Salsa", date: "2026-11-02T19:00:00", location: "Santa Ana", category: "party", categoryLabel: "Social", style: "Salsa", image: "/images/dncer-community-v2.png", price: 5000, currency: "CRC" },
  { id: "demo-battle", title: "Batalla Urbana", date: "2026-11-08T16:00:00", location: "San José", category: "battle", categoryLabel: "Batalla", style: "All styles", image: "/dancer.jpg", price: 6000, currency: "CRC" },
  { id: "demo-afro", title: "Clase de Afro", date: "2026-11-15T18:00:00", location: "Heredia", category: "open_class", categoryLabel: "Clase", style: "Afro", image: "/images/dncer-community-v2.png", price: 4500, currency: "CRC" },
  { id: "demo-festival", title: "dncer Festival", date: "2026-11-22T14:00:00", location: "San José", category: "festival", categoryLabel: "Festival", style: "All styles", image: "/dancer.jpg", price: 12000, currency: "CRC" },
  { id: "demo-show", title: "Movimiento en escena", date: "2026-11-28T19:00:00", location: "Escazú", category: "show", categoryLabel: "Show", style: "Contemporáneo", image: "/images/dncer-hero-v2.png", price: 7000, currency: "CRC" },
];
