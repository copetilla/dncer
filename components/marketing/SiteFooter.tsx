import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-dncer-border px-2 py-8 md:px-6">
      <div><Link href="/" className="text-3xl font-black tracking-[-.08em]">dncer<span className="ml-1 align-top text-[9px] tracking-normal">®</span></Link><p className="mt-2 text-xs text-dncer-text-secondary">El movimiento nos conecta.</p></div>
      <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-dncer-text-secondary">
        <Link href="/academias">Academias</Link><Link href="/eventos">Organizadores</Link><Link href="/events">Buscar eventos</Link><Link href="/planes">Planes</Link><Link href="/contacto">Contacto</Link>
      </nav>
    </footer>
  );
}
