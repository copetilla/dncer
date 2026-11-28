import { Suspense, type ReactNode } from "react";
import Navbar from "@/components/navbar/Navbar";
import SiteFooter from "./SiteFooter";

export default function PublicPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-dncer-background text-dncer-text [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-dncer-primary [&_:focus-visible]:outline-offset-4">
      <div className="mx-auto max-w-[1600px] px-4 pt-3 md:px-8">
        <Suspense fallback={<div className="h-16" />}><Navbar /></Suspense>
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}
