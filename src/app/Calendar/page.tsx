import type { Metadata } from "next";

import CalendarView from "@/components/calendar/CalendarView";
import { getDictionary } from "@/dictionary/server";

export async function generateMetadata(): Promise<Metadata> {
    const dict = await getDictionary();
    return { title: `${dict.calendar.title} | ApplyFlow` };
}

export default function CalendarPage() {
    return <CalendarView />;
}
