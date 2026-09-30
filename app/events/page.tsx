import { EventCard } from "@/components/dance/event-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface Event {
    id: string;
    title: string;
    locationId: string;
    locationName: string;
    cost: number;
    eventDate: string;
    imageUrl: string;
    style: string;
}

export default async function AllEventsPage() {
    // 1. Consultamos el usuario actual en el servidor de Supabase
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    let userName = "";
    let events: Event[] = [];

    // 2. Obtenemos todos los eventos desde tu backend de Spring Boot
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events`, {
            cache: 'no-store'
        });

        if (res.ok) {
            events = await res.json();
        } else {
            console.error("El servidor respondió con error:", res.status);
        }
    } catch (e) {
        console.error("ERROR CRÍTICO AL HACER FETCH DE EVENTOS:", e);
    }

    // 3. Obtenemos el nombre del usuario desde Oracle si está logueado
    if (user) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/user/${user.id}`);
            if (response.ok) {
                const profile = await response.json();
                userName = profile.firstName;
            }
        } catch (e) {
            console.error("Error al obtener el nombre del backend:", e);
        }
    }

    if (!userName) userName = "Bailarín";

    // Acción para cerrar sesión
    const signOut = async () => {
        'use server'
        const supabaseClient = await createClient();
        await supabaseClient.auth.signOut();
        redirect('/events');
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Navbar idéntico al Home */}
            <nav className="flex items-center justify-between p-6 border-b border-zinc-900">
                <Link href="/">
                    <img
                        src="/logo.png"
                        alt="dncer logo"
                        className="h-16 md:h-20 w-auto object-contain"
                    />
                </Link>

                {/* Renderizado condicional según la sesión */}
                <div className="flex gap-4 items-center">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-zinc-300">
                                Hola, <span className="text-white">{userName}</span>
                            </span>

                            <form action={signOut}>
                                <Button
                                    variant="outline"
                                    type="submit"
                                    className="border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                                >
                                    Cerrar sesión
                                </Button>
                            </form>
                        </div>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-zinc-900">
                                    Entrar
                                </Button>
                            </Link>
                            <Link href="/register">
                                <Button className="bg-white text-black hover:bg-zinc-200">
                                    Registrarse
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Cabecera de la sección */}
                <div className="flex flex-col gap-4 mb-10">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors w-fit"
                    >
                        <ArrowLeft size={16} />
                        Volver a inicio
                    </Link>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Todos los Eventos</h1>
                            <p className="text-zinc-400 mt-2">Explora la agenda completa de clases, cyphers y batallas urbanas.</p>
                        </div>
                        <Link href="/events/create">
                            <Button className="bg-white text-black hover:bg-zinc-200">
                                Crear Evento
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Grid completo de eventos */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-6">
                    {events.length > 0 ? (
                        events.map((event) => (
                            <EventCard
                                key={event.id}
                                id={event.id}
                                title={event.title}
                                location={
                                    event.locationId
                                        ? `Sede ID: ${String(event.locationId).substring(0, 8)}...`
                                        : event.locationName || "Sede principal"
                                }
                                price={`₡${event.cost.toLocaleString()}`}
                                date={new Date(event.eventDate).toLocaleDateString('es-CR', { month: 'short', day: 'numeric' })}
                                time={new Date(event.eventDate).toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' })}
                                type={event.style}
                                imageUrl={event.imageUrl}
                            />
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-20 text-zinc-500 border border-zinc-900 rounded-3xl">
                            <p className="text-lg">No hay eventos programados en este momento.</p>
                            <p className="text-sm text-zinc-600 mt-1">Vuelve más tarde o crea uno nuevo para la comunidad.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}