import type { ReactNode } from "react";
import Navbar from "@/components/navbar/navbar";
import "./discovery.css";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <div className="discovery-shell"><Navbar />{children}</div>;
}
