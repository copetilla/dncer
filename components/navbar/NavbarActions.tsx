import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";

type NavbarActionsProps = {
    userEmail?: string | null;
    signOut: () => Promise<void>;
};

export default function NavbarActions({
    userEmail,
    signOut,
}: NavbarActionsProps) {
    return (
        <div className="flex items-center gap-1">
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
            z-50
            w-[210px]
            rounded-2xl
            border border-dncer-border
            bg-dncer-surface/95
            p-4
            text-xs text-dncer-text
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
              transition
              hover:bg-dncer-surface-secondary

              [&::-webkit-details-marker]:hidden
            "
                    >
                        Mi cuenta
                        <ArrowUpRight size={13} />
                    </summary>

                    <div
                        className="
              absolute top-[calc(100%+15px)] right-0
              z-50
              w-[230px]
              rounded-2xl
              border border-dncer-border
              bg-dncer-surface/95
              p-4
              text-xs text-dncer-text
              shadow-xl
              backdrop-blur-xl

            "
                    >
                        <p className="break-all text-dncer-text-secondary ">
                            {userEmail}
                        </p>

                        <form action={signOut}>
                            <button
                                type="submit"
                                className="
                  mt-3 cursor-pointer
                  font-medium
                  text-dncer-text

                "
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
              hidden rounded-full
              px-4 py-2.5
              text-[12px] font-medium
              text-dncer-text-secondary
              transition

              hover:bg-dncer-surface-secondary
              hover:text-dncer-text

              md:block
            "
                    >
                        Entrar
                    </Link>

                    <Link
                        href="/register"
                        className="
              group
              hidden items-center gap-2
              rounded-full
              bg-dncer-primary
              px-5 py-2.5
              text-[12px] font-medium
              text-dncer-primary-foreground
              transition-all duration-300

              hover:bg-dncer-primary-hover

              md:flex
            "
                    >
                        Registrarse

                        <ArrowUpRight
                            size={13}
                            className="
                transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
                        />
                    </Link>
                </>
            )}
        </div>
    );
}
