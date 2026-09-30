import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CreateEventForm from '@/components/events/create-event-form'

// Definimos la interfaz para las ubicaciones
interface Location {
    id: string;
    name: string; // O el campo que tengas en tu modelo para el nombre de la sede
}

export default async function CreateEventPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Si no está logueado, lo mandamos al login
    if (!user) {
        redirect('/login')
    }

    // Obtenemos las ubicaciones disponibles desde tu backend de Spring Boot
    let locations: Location[] = []
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/locations`, {
            cache: 'no-store' // Para asegurar datos frescos
        })
        if (res.ok) {
            locations = await res.json()
        }
    } catch (e) {
        console.error("Error al cargar ubicaciones:", e)
    }

    return <CreateEventForm instructorId={user.id} locations={locations} />
}