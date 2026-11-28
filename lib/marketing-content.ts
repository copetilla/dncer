import { CalendarDays, Users, MapPin, Ticket, Wallet, GraduationCap, Megaphone, ScanLine, Repeat2 } from "lucide-react";
import type { Feature } from "@/components/marketing/FeatureGrid";

export const academyFeatures: Feature[] = [
  { title: "Tu agenda, en un lugar", description: "Clases abiertas, talleres y programación recurrente para que tu comunidad encuentre su próximo entrenamiento.", icon: CalendarDays },
  { title: "Alumnos y equipo", description: "Una organización con roles para administradores, instructores y estudiantes.", icon: Users },
  { title: "Membresías a tu manera", description: "Planes por créditos, acceso ilimitado, estilos o eventos específicos, según la propuesta de tu academia.", icon: Wallet },
  { title: "Sedes y salones", description: "Organiza tus espacios, sus horarios y las fechas en las que no estarán disponibles.", icon: MapPin },
  { title: "Instructores conectados", description: "Invitaciones para que cada instructor confirme su participación en tus clases y eventos.", icon: GraduationCap },
  { title: "Reservas y asistencia", description: "Una experiencia para gestionar el acceso a cada clase y acompañar la participación de tu comunidad.", icon: ScanLine },
];

export const organizerFeatures: Feature[] = [
  { title: "Un evento con identidad", description: "Título, portada, estilos y descripción para contarle a la comunidad qué hace especial tu propuesta.", icon: Megaphone },
  { title: "Una fecha o muchas", description: "Un encuentro puntual, un festival con varias sesiones o una programación recurrente.", icon: Repeat2 },
  { title: "Entradas y reservas", description: "Acceso por entrada o reserva por sesión, con tarifas y monedas según el formato del encuentro.", icon: Ticket },
  { title: "Tu equipo en la pista", description: "Instructores, competidores, jueces y staff dentro de una misma organización.", icon: Users },
  { title: "Ubicaciones flexibles", description: "Utiliza una sede registrada o comparte la dirección de un espacio externo.", icon: MapPin },
  { title: "Asistencia organizada", description: "Una propuesta de control de acceso para acompañar a tu equipo el día del evento.", icon: ScanLine },
];

// Propuesta provisional autorizada por el usuario; no son tarifas comerciales vigentes.
export const platformPlans = [
  { name: "Primer paso", price: 9900, description: "Para instructores y proyectos que empiezan a reunir a su comunidad.", audience: "Independientes", featured: false, features: ["Perfil de tu proyecto", "Agenda de clases y eventos", "Una sede", "Soporte por correo"] },
  { name: "En movimiento", price: 24900, description: "Para academias con una agenda activa y un equipo que crece contigo.", audience: "Academias", featured: true, features: ["Todo lo de Primer paso", "Equipo de instructores", "Gestión de membresías", "Varias sedes y salones", "Reservas y asistencia"] },
  { name: "Toda la pista", price: 49900, description: "Para organizaciones con múltiples espacios y grandes encuentros.", audience: "Organizaciones", featured: false, features: ["Todo lo de En movimiento", "Eventos con varias sesiones", "Entradas y control de acceso", "Acompañamiento de configuración", "Atención prioritaria"] },
];
