import BookingButton from "@/components/BookingButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock, MapPin, Ticket, User, Music } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";


// 1. Función dinámica que consulta a tu API de Spring Boot
const getEventDetails = async (id: string) => {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}`, {
            cache: 'no-store'
        });
        if (!res.ok) return null;
        return await res.json();
    } catch (error) {
        console.error("Error al obtener detalles del evento:", error);
        return null;
    }
};

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const event = await getEventDetails(id);

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Si el fetch falla o el ID no existe, mostramos 404
    if (!event) notFound();

    // Formatear fechas y datos reales
    const eventDate = new Date(event.eventDate);
    const dateFormatted = eventDate.toLocaleDateString('es-CR', { day: 'numeric', month: 'long', year: 'numeric' });
    const timeFormatted = eventDate.toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            <nav className="p-6 max-w-6xl mx-auto w-full flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft size={16} /> Volver a inicio
                </Link>
            </nav>

            <main className="max-w-6xl mx-auto px-6 mt-4">
                <div className="w-full h-64 md:h-[400px] rounded-3xl overflow-hidden relative border border-zinc-800">
                    <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                        <Badge className="mb-4 bg-zinc-900/80 backdrop-blur-md text-white border-zinc-700">
                            {event.style}
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">{event.title}</h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Sobre el evento</h2>
                            <p className="text-zinc-400 text-lg leading-relaxed">{event.description || "Un encuentro para la comunidad."}</p>
                        </section>
                    </div>

                    <div className="relative">
                        <div className="sticky top-10">
                            <Card className="p-6 bg-zinc-950 border-zinc-800 text-white shadow-2xl">
                                <div className="space-y-6">
                                    <div className="flex items-end justify-between border-b border-zinc-800/50 pb-6">
                                        <div>
                                            <p className="text-sm text-zinc-500 font-medium">Entrada</p>
                                            <p className="text-3xl font-bold mt-1">₡{event.cost.toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-4">
                                            <Calendar className="text-zinc-500" size={20} />
                                            <div><p className="font-medium">Fecha</p><p className="text-sm text-zinc-400">{dateFormatted}</p></div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <Clock className="text-zinc-500" size={20} />
                                            <div><p className="font-medium">Hora</p><p className="text-sm text-zinc-400">{timeFormatted}</p></div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <MapPin className="text-zinc-500" size={20} />
                                            <div><p className="font-medium">Sede</p><p className="text-sm text-zinc-400">{event.locationName}</p></div>
                                        </div>
                                    </div>
                                    <BookingButton
                                        eventId={event.id}
                                        eventCost={event.cost}
                                        userId={user?.id || null}
                                    />
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}