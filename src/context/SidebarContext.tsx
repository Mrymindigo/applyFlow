"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface SidebarContextValue {
    open: boolean;
    openSidebar: () => void;
    closeSidebar: () => void;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const openSidebar = useCallback(() => setOpen(true), []);
    const closeSidebar = useCallback(() => setOpen(false), []);
    const value = useMemo(() => ({ open, openSidebar, closeSidebar }), [open, openSidebar, closeSidebar]);

    return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
    const ctx = useContext(SidebarContext);
    if (!ctx) throw new Error("useSidebar must be used inside <SidebarProvider>");
    return ctx;
}
