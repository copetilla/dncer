import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default async function Navbar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  async function signOut() {
    "use server";

    const client = await createClient();
    await client.auth.signOut();

    redirect("/");
  }

  return (
    <header
      className="
        relative z-50
        flex w-full items-center justify-between
        mb-4 rounded-full  px-3 py-3 backdrop-blur-xl md:px-5
      "
    >
      {/* Logo */}
      <Link
        href="/"
        aria-label="dncer, inicio"
        className="
          flex items-start
          px-4
          text-[24px] leading-none
          font-black tracking-[-2px]
          text-dncer-text

        "
      >
        dncer
        <span className="ml-0.5 text-[7px] font-medium tracking-normal">
          ®
        </span>
      </Link>

      <DesktopNav
        userEmail={user?.email}
        signOut={signOut}
      />

      <MobileNav
        userEmail={user?.email}
        signOut={signOut}
      />
    </header>
  );
}
