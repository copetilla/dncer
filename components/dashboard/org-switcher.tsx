"use client"

import { type ElementType, useState } from 'react'
import { ChevronsUpDown, Plus } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar"

function OrgSwitcher({ organizations }: {
    organizations: {
        name: string
        logo: ElementType
        plan: string
    }[]
}) {

    const { isMobile } = useSidebar()
    const [activeIndex, setActiveIndex] = useState(0)
    const activeOrganization = organizations[activeIndex] ?? organizations[0]

    if (!activeOrganization) { return null }

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger render={<SidebarMenuButton
                            size="lg"
                            className='data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground'
                        />}>
                            <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground '>
                                <activeOrganization.logo />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium">{activeOrganization.name}</span>
                                <span className="truncate text-xs">{activeOrganization.plan}</span>
                            </div>
                            <ChevronsUpDown className="ml-auto" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side={isMobile ? "bottom" : "right"} align="start">
                        <DropdownMenuGroup>
                        <DropdownMenuLabel>Organizations</DropdownMenuLabel>
                        {organizations.map((org, index) => (
                            <DropdownMenuItem key={org.name} onClick={() => setActiveIndex(index)}>
                                <div>
                                    <org.logo />
                                </div>
                                {org.name}
                                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                            </DropdownMenuItem>
                        ))}
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2 p-2">
                            <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                                <Plus className="size-4" />
                            </div>
                            <div className="font-medium text-muted-foreground">Add team</div>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    )
}

export default OrgSwitcher
