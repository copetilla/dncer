'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { createClient } from '@/lib/supabase/client'

interface Location {
    id: string;
    name: string;
}

interface Props {
    instructorId: string;
    locations: Location[];
}

export default function CreateEventForm({ instructorId, locations }: Props) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData(e.currentTarget)
        const file = formData.get('image') as File

        try {
            let imageUrl = ""

            // 1. Subir imagen a Supabase Storage (Esto ya sabemos que funciona)
            if (file && file.size > 0) {
                const supabase = createClient()
                const fileName = `${Date.now()}-${file.name}`

                const { data, error: uploadError } = await supabase.storage
                    .from('events')
                    .upload(fileName, file)

                if (uploadError) {
                    throw new Error("Error al subir la imagen: " + uploadError.message)
                }

                const { data: publicUrlData } = supabase.storage
                    .from('events')
                    .getPublicUrl(data.path)

                imageUrl = publicUrlData.publicUrl
            }

            // 2. Asegurar formato de fecha con segundos (agregando ":00" si no los tiene)
            let rawDate = formData.get('eventDate') as string
            if (rawDate && rawDate.length === 16) {
                rawDate += ":00"
            }

            const eventData = {
                instructorId: instructorId,
                locationId: formData.get('locationId'),
                title: formData.get('title'),
                style: formData.get('style'),
                capacity: Number(formData.get('capacity')),
                cost: Number(formData.get('cost')),
                eventDate: rawDate,
                imageUrl: imageUrl
            }

            console.log("Enviando a Spring Boot:", eventData) // <-- Mira esto en la consola del navegador (F12)

            // 3. Enviar a Spring Boot
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(eventData),
            })

            // Si Java responde con error, leemos el texto exacto del backend
            if (!response.ok) {
                const errorText = await response.text()
                throw new Error(`Error en el servidor Java (${response.status}): ${errorText}`)
            }

            router.push('/')
            router.refresh()

        } catch (err: any) {
            console.error("Detalle del error:", err)
            setError(err.message || "Ocurrió un error inesperado")
        } finally {
            setLoading(false)
        }
    }

    // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    //     e.preventDefault()
    //     setLoading(true)
    //     setError(null)

    //     const formData = new FormData(e.currentTarget)
    //     const file = formData.get('image') as File

    //     try {
    //         let imageUrl = ""

    //         // 1. Subir imagen a Supabase Storage (Bucket: events)
    //         if (file && file.size > 0) {
    //             const supabase = createClient()
    //             const fileName = `${Date.now()}-${file.name}`

    //             const { data, error: uploadError } = await supabase.storage
    //                 .from('events')
    //                 .upload(fileName, file)

    //             if (uploadError) {
    //                 throw new Error("Error al subir la imagen: " + uploadError.message)
    //             }

    //             const { data: publicUrlData } = supabase.storage
    //                 .from('events')
    //                 .getPublicUrl(data.path)

    //             imageUrl = publicUrlData.publicUrl
    //         }

    //         // 2. Construir el payload con el instructorId automático y la ubicación seleccionada
    //         const eventData = {
    //             instructorId: instructorId, // ¡Automático del usuario logueado!
    //             locationId: formData.get('locationId'),
    //             title: formData.get('title'),
    //             style: formData.get('style'),
    //             capacity: Number(formData.get('capacity')),
    //             cost: Number(formData.get('cost')),
    //             eventDate: formData.get('eventDate'),
    //             imageUrl: imageUrl
    //         }

    //         // 3. Enviar a Spring Boot
    //         const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events`, {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify(eventData),
    //         })

    //         if (!response.ok) {
    //             throw new Error("Error al registrar el evento en el servidor.")
    //         }

    //         router.push('/')
    //         router.refresh()

    //     } catch (err: any) {
    //         setError(err.message || "Ocurrió un error inesperado")
    //     } finally {
    //         setLoading(false)
    //     }
    // }

    return (
        <div className="min-h-screen bg-black text-white py-16 px-6">
            <div className="max-w-xl mx-auto border border-zinc-900 bg-zinc-950 p-8 rounded-2xl shadow-2xl">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Crear Nuevo Evento</h1>
                <p className="text-sm text-zinc-400 mb-8">
                    Configura los detalles del taller, cypher o batalla para la comunidad.
                </p>

                {error && (
                    <div className="mb-6 p-4 bg-red-950/50 border border-red-900 text-red-300 text-sm rounded-lg">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Título */}
                    <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
                            Título del Evento
                        </label>
                        <input
                            type="text"
                            name="title"
                            required
                            placeholder="Ej. Underground Cypher Vol. 4"
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors"
                        />
                    </div>

                    {/* Estilo de Baile */}
                    <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
                            Estilo / Género
                        </label>
                        <input
                            type="text"
                            name="style"
                            required
                            placeholder="Ej. Hip Hop, Dancehall, Locking..."
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Capacidad */}
                        <div>
                            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
                                Capacidad Máxima
                            </label>
                            <input
                                type="number"
                                name="capacity"
                                required
                                min="1"
                                placeholder="Ej. 30"
                                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors"
                            />
                        </div>

                        {/* Costo */}
                        <div>
                            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
                                Costo (₡)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                name="cost"
                                required
                                min="0"
                                placeholder="Ej. 5000"
                                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors"
                            />
                        </div>
                    </div>

                    {/* Fecha y Hora */}
                    <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
                            Fecha y Hora del Evento
                        </label>
                        <input
                            type="datetime-local"
                            name="eventDate"
                            required
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                        />
                    </div>

                    {/* Selector de Sede / Ubicación */}
                    <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
                            Sede / Ubicación
                        </label>
                        <select
                            name="locationId"
                            required
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                        >
                            <option value="">Selecciona una sede...</option>
                            {locations.map((loc) => (
                                <option key={loc.id} value={loc.id} className="bg-zinc-900 text-white">
                                    {loc.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Imagen del Evento */}
                    <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
                            Imagen Promocional
                        </label>
                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 cursor-pointer"
                        />
                    </div>

                    {/* Botón de Envío */}
                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-black hover:bg-zinc-200 py-3 font-medium transition-colors"
                    >
                        {loading ? "Publicando evento..." : "Publicar Evento"}
                    </Button>
                </form>
            </div>
        </div>
    )
}