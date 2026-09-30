import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    // 'next' es a donde queremos enviar al usuario tras confirmar (por defecto al perfil)
    const next = searchParams.get('next') ?? '/profile'

    if (code) {
        const supabase = await createClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)

        if (!error) {
            return NextResponse.redirect(`${origin}${next}`)
        }
    }

    // Si hay error o no hay código, lo mandamos al login con un mensaje
    return NextResponse.redirect(`${origin}/login?message=No se pudo verificar la cuenta`)
}