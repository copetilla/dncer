import Link from "next/link";
export default function notFound() {
  return <main className="flex min-h-screen flex-col items-center justify-center bg-dncer-background px-5 text-center text-dncer-text"><p className="text-6xl font-black tracking-tighter text-dncer-primary-ink">dncer</p><h1 className="mt-8 text-3xl font-bold">No encontramos este evento</h1><p className="mt-3 text-dncer-text-secondary">El enlace puede ser incorrecto o el evento ya no está publicado.</p><Link href="/events" className="mt-6 rounded-full bg-dncer-primary px-6 py-3 text-dncer-primary-foreground">Explorar eventos</Link></main>;
}

