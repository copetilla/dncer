import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ThemeToggle from "@/components/navbar/ThemeToggle";
import NavbarActions from "@/components/navbar/NavbarActions";
import BackButton from "./BackButton";

export default async function OrganizationNavbar() {
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  async function signOut() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/");
  }
  return <header className="relative z-50 mb-4 flex flex-wrap items-center justify-between gap-3 py-4">
    <div className="flex items-center gap-3"><BackButton /><Link href="/" aria-label="dncer, inicio" className="flex items-start text-[24px] leading-none font-black tracking-[-2px]">dncer<span className="ml-0.5 text-[7px] font-medium tracking-normal">®</span></Link></div>
    <div className="flex items-center gap-1"><ThemeToggle /><div className="[&_a]:inline-flex [&_a]:px-3 [&_a]:text-xs"><NavbarActions userEmail={user?.email} signOut={signOut} /></div></div>
  </header>;
}
