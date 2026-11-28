import { Suspense, type ReactNode } from "react";
import OrganizationNavbar from "@/components/organization/Navbar";

export default function OrganizationLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-dncer-background text-dncer-text [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-dncer-primary">
            <div className="mx-auto max-w-[1440px] px-4 pb-10 md:px-8">
                <Suspense fallback={<div className="h-20" />}><OrganizationNavbar /></Suspense>
                {children}
                <footer className="mt-16 flex justify-between gap-4 border-t border-dncer-border py-6 text-xs text-dncer-text-secondary"><span>El movimiento nos conecta.</span><span>Con dncer®</span></footer>
            </div>
        </div>
    );
}
