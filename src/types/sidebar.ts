export interface SidebarMenuItemProps {
    title: string,
    icon: React.ReactNode,
    href: string,
    // active:boolean,
    onClick?: () => void
}