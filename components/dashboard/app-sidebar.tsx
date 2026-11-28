"use client"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
} from "@/components/ui/sidebar"
import {
    GalleryVerticalEnd,
} from "lucide-react"
import OrgSwitcher from "./org-switcher"

export function AppSidebar() {
    const organizations = [{ "name": "Cypher", logo: GalleryVerticalEnd, "plan": "prueba" }]
    return (
        <Sidebar>
            <SidebarHeader>
                <OrgSwitcher organizations={organizations} />
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup />
                <SidebarGroup />
            </SidebarContent>
            <SidebarFooter>
            </SidebarFooter>
        </Sidebar>
    )
}
