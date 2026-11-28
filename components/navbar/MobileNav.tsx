"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    ArrowUpRight,
    Globe2,
    LogOut,
    Menu,
    User,
    X,
} from "lucide-react";
import { useState } from "react";
import { navItems } from "./NavItems";
import ThemeToggle from "./ThemeToggle";

type MobileNavProps = {
    userEmail?: string | null;
    signOut: () => Promise<void>;
};

export default function MobileNav({
    userEmail,
    signOut,
}: MobileNavProps) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex items-center gap-1 min-[1100px]:hidden">
            <ThemeToggle />
            {/* Idioma */}
            <details className="relative">
                <summary
                    aria-label="Idioma"
                    className="
            flex size-10 cursor-pointer list-none
            items-center justify-center
            rounded-full
            text-dncer-text-secondary
            transition
            hover:bg-dncer-surface-secondary
            hover:text-dncer-text

            [&::-webkit-details-marker]:hidden
          "
                >
                    <Globe2 size={17} />
                </summary>

                <div
                    className="
            absolute top-[calc(100%+12px)] right-0
            z-60
            w-[210px]
            rounded-2xl
            border border-dncer-border
            bg-dncer-surface
            p-4
            text-xs text-dncer-text
            shadow-xl
            

          "
                >
                    <strong>Idioma</strong>

                    <p className="mt-2">Español · Actual</p>

                    <p className="mt-1 text-dncer-text-secondary ">
                        Más idiomas próximamente.
                    </p>
                </div>
            </details>

            {/* Botón hamburguesa */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isOpen}
                className="
          flex size-10
          cursor-pointer
          items-center justify-center
          rounded-full
          shadow-dncer-border
          shadow-2xs
           bg-dncer-surface
          text-dncer-text
          transition
          hover:bg-dncer-surface-secondary

        "
            >
                {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>

            {/* Menú */}
            {isOpen && (
                <nav
                    aria-label="Navegación móvil"
                    className="
            absolute top-full right-3 left-3
            z-50
            mt-3
            rounded-3xl
            border border-dncer-border
            bg-dncer-surface
            p-3
            shadow-xl
            

          "
                >
                    {/* Navegación */}
                    <div className="space-y-1">
                        {navItems.map((item) => {
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`
                    flex items-center justify-between
                    rounded-2xl
                    px-4 py-3.5
                    text-sm font-bold
                    transition

                    ${isActive
                                            ? `
                          bg-dncer-primary
                          text-dncer-primary-foreground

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

                                    {isActive && (
                                        <span className="size-1.5 rounded-full bg-current" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Separador */}
                    <div className="my-3 h-px bg-dncer-surface-secondary " />

                    {/* Usuario */}
                    {userEmail ? (
                        <div>
                            <div
                                className="
                  flex items-center gap-3
                  rounded-2xl
                  px-4 py-3
                "
                            >
                                <div
                                    className="
                    flex size-9 shrink-0
                    items-center justify-center
                    rounded-full
                    bg-dncer-surface-secondary

                  "
                                >
                                    <User size={16} />
                                </div>

                                <div className="min-w-0">
                                    <p
                                        className="
                      text-xs font-medium
                      text-dncer-text

                    "
                                    >
                                        Mi cuenta
                                    </p>

                                    <p
                                        className="
                      truncate
                      text-xs
                      text-dncer-text-secondary

                    "
                                    >
                                        {userEmail}
                                    </p>
                                </div>
                            </div>

                            <form action={signOut}>
                                <button
                                    type="submit"
                                    className="
                    flex w-full cursor-pointer
                    items-center justify-between
                    rounded-2xl
                    px-4 py-3
                    text-sm
                    text-dncer-text-secondary
                    transition
                    hover:bg-dncer-surface-secondary
                    hover:text-dncer-text

                  "
                                >
                                    Cerrar sesión

                                    <LogOut size={16} />
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {/* Entrar */}
                            <Link
                                href="/login"
                                onClick={() => setIsOpen(false)}
                                className="
                  flex items-center justify-center
                  rounded-2xl
                  px-4 py-3
                  text-sm font-medium
                  text-dncer-text-secondary
                  transition
                  hover:bg-dncer-surface-secondary
                  hover:text-dncer-text

                "
                            >
                                Entrar
                            </Link>

                            {/* Registrarse */}
                            <Link
                                href="/register"
                                onClick={() => setIsOpen(false)}
                                className="
                  group
                  flex items-center justify-between
                  rounded-2xl
                  bg-dncer-primary
                  px-4 py-3.5
                  text-sm font-medium
                  text-dncer-primary-foreground
                  transition

                  hover:bg-dncer-primary-hover

                "
                            >
                                Registrarse

                                <ArrowUpRight
                                    size={16}
                                    className="
                    transition-transform
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                                />
                            </Link>
                        </div>
                    )}
                </nav>
            )}
        </div>
    );
}

