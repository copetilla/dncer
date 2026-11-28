"use client";
import { useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EventShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); setMessage("Enlace copiado"); }
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) setMessage("No se pudo compartir. Copia el enlace del navegador.");
    }
  }
  return <div><Button variant="outline" onClick={share} className="border-dncer-border bg-dncer-surface text-dncer-text hover:bg-dncer-surface-secondary"><Share2 />Compartir</Button><p role="status" className="mt-1 text-xs text-dncer-text-secondary">{message}</p></div>;
}
