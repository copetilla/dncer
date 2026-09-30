"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface BookingButtonProps {
    eventId: string;
    eventCost: number;
    userId: string | null; // <-- Recibimos el ID del usuario como prop
}

export default function BookingButton({ eventId, eventCost, userId }: BookingButtonProps) {
    const [loading, setLoading] = useState(false);

    const handleBooking = async () => {
        if (!userId) {
            alert("Debes iniciar sesión para asegurar tu lugar.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/bookings`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    studentId: userId, // Usamos el ID seguro que vino del servidor
                    eventId: eventId,
                    paidAmount: eventCost,
                }),
            });

            if (res.ok) {
                alert("¡Lugar asegurado con éxito!");
            } else {
                const errorData = await res.json();
                alert(`Error al reservar: ${errorData.message || "Inténtalo de nuevo"}`);
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            alert("No se pudo conectar con el servidor.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            onClick={handleBooking}
            disabled={loading || !userId}
            className="w-full bg-white text-black hover:bg-zinc-200 mt-4 py-6 text-base font-medium"
        >
            {loading ? "Procesando..." : !userId ? "Inicia sesión para reservar" : "Asegurar mi lugar"}
        </Button>
    );
}