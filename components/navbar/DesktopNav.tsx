"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { navItems } from "./NavItems";
import ThemeToggle from "./ThemeToggle";

type DesktopNavProps = {
    userEmail?: string | null;
    signOut: () => Promise<void>;
};

export default function DesktopNav({
    userEmail,
    signOut,
}: DesktopNavProps) {
    const pathname = usePathname();

    return (
        <>
            {/* Links centrales */}
            <nav
                aria-label="Navegación principal"
                className="
          absolute left-1/2
          hidden -translate-x-1/2
          items-center gap-1 rounded-full bg-dncer-surface p-1
          text-[12px] font-medium
          min-[1100px]:flex
        "
            >
                {navItems.map((item) => {
                    const isActive =
                        item.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
                rounded-full
                px-4 py-2.5
                transition

                ${isActive
                                    ? `
                      bg-dncer-primary text-dncer-primary-foreground

                    `
                                    : `
                      text-dncer-text-secondary
                      hover:bg-dncer-surface-secondary
                      hover:text-dncer-text

                    `
                                }
              `}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Acciones derecha */}
            <div className="hidden items-center gap-1 min-[1100px]:flex">
                <ThemeToggle />

                {/* Idioma */}
                <details className="relative">
                    <summary
                        aria-label="Idioma"
                        className="
              flex size-9 cursor-pointer list-none
              items-center justify-center
              rounded-full
              text-dncer-text-secondary
              transition

              hover:bg-dncer-surface-secondary
              hover:text-dncer-text

              [&::-webkit-details-marker]:hidden
            "
                    >
                        <Globe2 size={15} />
                    </summary>

                    <div
                        className="
              absolute top-[calc(100%+15px)] right-0
              w-[210px]
              rounded-2xl
              border border-dncer-border
              bg-dncer-surface/95
              p-4
              text-xs
              text-dncer-text
              shadow-xl
              backdrop-blur-xl

            "
                    >
                        <strong>Idioma</strong>

                        <p className="mt-2">
                            Español · Actual
                        </p>

                        <p className="mt-1 text-dncer-text-secondary ">
                            Más idiomas próximamente.
                        </p>
                    </div>
                </details>

                {/* Usuario */}
                {userEmail ? (
                    <details className="relative">
                        <summary
                            className="
                flex cursor-pointer list-none
                items-center gap-2
                rounded-full
                border border-dncer-border
                px-5 py-2.5
                text-[12px] font-medium
                text-dncer-text

                [&::-webkit-details-marker]:hidden
              "
                        >
                            Mi cuenta
                            <ArrowUpRight size={13} />
                        </summary>

                        <div
                            className="
                absolute top-[calc(100%+15px)] right-0
                w-[230px]
                rounded-2xl
                bg-dncer-surface
                p-4
                text-xs
                shadow-xl

              "
                        >
                            <p className="break-all text-dncer-text-secondary">
                                {userEmail}
                            </p>

                            <form action={signOut}>
                                <button
                                    type="submit"
                                    className="mt-3 cursor-pointer font-medium"
                                >
                                    Cerrar sesión
                                </button>
                            </form>
                        </div>
                    </details>
                ) : (
                    <>
                        <Link
                            href="/login"
                            className="
                rounded-full
                px-4 py-2.5
                text-[12px] font-medium
                text-dncer-text-secondary
                transition

                hover:bg-dncer-surface-secondary
                hover:text-dncer-text

              "
                        >
                            Entrar
                        </Link>

                        <Link
                            href="/register"
                            className="
                group
                flex items-center gap-2
                rounded-full
                bg-dncer-text
                px-5 py-2.5
                text-[12px] font-medium
                text-dncer-background
                transition

                hover:opacity-85
              "
                        >
                            Registrarse

                            <ArrowUpRight
                                size={13}
                                className="
                  transition-transform
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
                            />
                        </Link>
                    </>
                )}
            </div>
        </>
    );
}


