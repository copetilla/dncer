"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return <button type="button" aria-label="Volver a la página anterior" onClick={() => window.history.length > 1 ? router.back() : router.push("/")} className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-dncer-border transition-colors hover:bg-dncer-surface-secondary"><ArrowLeft size={18} /></button>;
}
