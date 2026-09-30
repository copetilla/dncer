import { RegisterForm } from "@/components/register-form"
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function RegisterPage({
    searchParams
}: {
    searchParams: Promise<{ message?: string }>
}) {
    const { message } = await searchParams

    const signUp = async (formData: FormData) => {
        'use server'
        let redirectUrl = ''

        try {
            const email = formData.get('email') as string
            const password = formData.get('password') as string
            const firstName = formData.get('firstName') as string // Asegúrate de pedir esto en tu RegisterForm
            const lastName = formData.get('lastName') as string   // Asegúrate de pedir esto en tu RegisterForm

            const supabase = await createClient()

            const { data, error } = await supabase.auth.signUp({
                email,
                password,
            })

            if (error) {
                redirectUrl = `/register?message=${error.message}`
            } else if (data.user) {
                // Sincronizamos con tu backend de Spring Boot
                try {
                    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/sync`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            id: data.user.id,
                            email: data.user.email,
                            firstName: firstName || 'Nuevo',
                            lastName: lastName || 'Usuario',
                            role: 'STUDENT',
                            sinpePhone: null
                        })
                    })
                } catch (syncErr) {
                    console.error("Error sincronizando con Spring Boot:", syncErr)
                }

                redirectUrl = '/login?registered=true'
            }
        } catch (err) {
            redirectUrl = '/register?message=Internal server error.'
        }

        if (redirectUrl) {
            redirect(redirectUrl)
        }
    }

    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
            <div className="w-full max-w-sm md:max-w-4xl">
                <RegisterForm action={signUp} message={message} />
            </div>
        </div>
    )
}