import { LoginForm } from "@/components/login-form"
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function LoginPage({
    searchParams
}: {
    searchParams: Promise<{ message?: string, registered?: string }>
}) {
    const { message, registered } = await searchParams

    const signIn = async (formData: FormData) => {
        'use server'
        const email = formData.get('email') as string
        const password = formData.get('password') as string
        const supabase = await createClient()


        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        if (error) {
            return redirect('/login?message=Invalid email or password.')
        }

        if (data.user) {
            try {
                // Opcional: Puedes hacer un fetch a tu backend de Spring Boot para obtener el nombre real de Oracle
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/${data.user.id}`);

                let firstName = "Usuario";
                let lastName = "Dncer";

                if (res.ok) {
                    const profile = await res.json();
                    firstName = profile.firstName || firstName;
                    lastName = profile.lastName || lastName;
                }

                // Actualizamos los metadatos en Supabase para que el Navbar los lea al instante
                await supabase.auth.updateUser({
                    data: { first_name: firstName, last_name: lastName }
                });

            } catch (syncErr) {
                console.error("Error actualizando metadatos en el login:", syncErr)
            }
        }

        return redirect('/')
    }

    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
            <div className="w-full max-w-sm md:max-w-4xl">
                <LoginForm action={signIn} message={message} registered={registered} />
            </div>
        </div>
    )
}