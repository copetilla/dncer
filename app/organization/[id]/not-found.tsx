import Link from "next/link";

export default function NotFound() {
  return <main className="py-24 text-center"><h1 className="text-4xl font-black tracking-tight uppercase">No encontramos esta organización.</h1><p className="mt-4 text-dncer-text-secondary">Revisa el enlace o descubre más de la comunidad.</p><Link href="/" className="mt-8 inline-block rounded-full bg-dncer-primary px-6 py-3 text-sm font-bold text-dncer-primary-foreground">Volver al inicio</Link></main>;
}
