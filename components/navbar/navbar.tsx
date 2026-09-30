import Link from "next/link";
import { Globe2, ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function Navbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  async function signOut() {
    "use server";
    const client = await createClient();
    await client.auth.signOut();
    redirect("/");
  }

  return (
    <header className="discovery-nav">
      <Link href="/" aria-label="dncer, inicio" className="discovery-logo">dncer<span>®</span></Link>
      <nav aria-label="Navegación principal" className="discovery-links">
        <Link href="/">Inicio</Link>
        <Link href="/#academias">Para academias</Link>
        <Link href="/#planes">Planes</Link>
        <Link href="/#contacto">Contacto</Link>
      </nav>
      <div className="discovery-account">
        <details className="discovery-menu">
          <summary aria-label="Idioma"><Globe2 size={16} /> ES</summary>
          <div className="discovery-popover"><strong>Idioma</strong><p>Español · Actual</p><p className="text-neutral-500">Más idiomas próximamente.</p></div>
        </details>
        {user ? (
          <details className="discovery-menu">
            <summary className="discovery-button">Mi cuenta <ArrowUpRight size={16} /></summary>
            <div className="discovery-popover"><p className="break-all">{user.email}</p><form action={signOut}><button type="submit" className="underline underline-offset-4">Cerrar sesión</button></form></div>
          </details>
        ) : <><Link className="discovery-login" href="/login">Entrar</Link><Link href="/register" className="discovery-button">Registrarse <ArrowUpRight size={16} /></Link></>}
      </div>
    </header>
  );
}
