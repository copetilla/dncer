export default function EventLoading() {
  return (
    <div className="min-h-screen bg-dncer-background p-4 text-dncer-text md:p-8" aria-busy="true">
      <div aria-hidden="true" className="mx-auto max-w-[1376px] select-none blur-md">
        <div className="mb-8 h-14 rounded-full bg-dncer-surface" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="aspect-square rounded-[32px] bg-dncer-secondary-soft" />
          <div className="space-y-6 py-3">
            <div className="h-10 w-40 rounded-full bg-dncer-secondary-soft" />
            <div className="h-16 w-3/4 rounded-2xl bg-dncer-primary-soft" />
            <div className="h-8 w-1/2 rounded-2xl bg-dncer-secondary-soft" />
            <div className="h-24 rounded-3xl bg-dncer-surface" />
            <div className="h-40 rounded-3xl bg-dncer-surface" />
          </div>
        </div>
      </div>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-dncer-background/40 backdrop-blur-md">
        <div role="status" aria-live="polite" className="text-center">
          <div aria-hidden="true" className="text-7xl leading-none font-black tracking-[-.08em] text-dncer-primary-ink motion-safe:animate-pulse md:text-8xl">dncer<span className="ml-1 align-top text-sm tracking-normal">®</span></div>
          <p className="mt-5 text-sm text-dncer-text-secondary">Preparando tu próxima pista…</p>
          <div aria-hidden="true" className="mx-auto mt-5 h-1 w-24 overflow-hidden rounded-full bg-dncer-secondary-soft"><div className="h-full w-1/2 rounded-full bg-dncer-primary motion-safe:animate-pulse" /></div>
        </div>
      </div>
    </div>
  );
}

