"use client";

export default function Error({ reset }: { reset: () => void }) {
  return <main className="py-20 text-center"><h1 className="text-3xl font-black uppercase">No pudimos cargar la organización.</h1><p className="mt-4 text-sm text-dncer-text-secondary">Intenta nuevamente en un momento.</p><button type="button" onClick={reset} className="mt-6 cursor-pointer rounded-full bg-dncer-primary px-6 py-3 text-sm font-bold text-dncer-primary-foreground">Reintentar</button></main>;
}
