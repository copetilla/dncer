"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function error({ retry }: { retry: () => void }) {
  return <main className="flex min-h-screen flex-col items-center justify-center bg-dncer-background px-5 text-center text-dncer-text"><p className="text-6xl font-black tracking-tighter text-dncer-primary-ink">dncer</p><h1 className="mt-8 text-2xl font-bold">No pudimos cargar el evento</h1><p className="mt-3 text-dncer-text-secondary">Intenta de nuevo en un momento.</p><Button onClick={retry} className="mt-6 bg-dncer-primary text-dncer-primary-foreground hover:bg-dncer-primary-hover">Reintentar</Button><Link href="/#eventos" className="mt-4 text-sm underline underline-offset-4">Volver a los eventos</Link></main>;
}

