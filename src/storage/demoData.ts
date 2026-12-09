import type { Applications, ApplySource } from "@/types/applications";
import { addDaysISO } from "@/utils/date";
import { newId } from "@/utils/id";

/**
 * Sample applications for trying the app. Dates are relative to "today",
 * so the demo never goes stale. Companies are fictional.
 */
export function createDemoApplications(today: string): Applications[] {
    const day = (offset: number) => addDaysISO(today, offset);

    const make = (
        company: string,
        title: string,
        type: string,
        location: string,
        history: [Applications["status"], number][],
        interviews: { daysFromNow: number; time: string; kind: string }[] = [],
        source?: [ApplySource, string?]
    ): Applications => ({
        id: newId(),
        company,
        title,
        type,
        location,
        status: history[history.length - 1][0],
        appliedAt: day(history[0][1]),
        createdAt: `${day(history[0][1])}T09:00:00.000Z`,
        statusHistory: history.map(([status, offset]) => ({ status, at: day(offset) })),
        interviews: interviews.map((i) => ({
            id: newId(),
            at: `${day(i.daysFromNow)}T${i.time}`,
            kind: i.kind,
        })),
        source: source?.[0],
        sourceName: source?.[1],
    });

    return [
        make("Nimbus Labs", "Front-End Developer", "Full-Time", "Remote", [["Applied", -1]], [], ["linkedin"]),
        make("Bluefin", "React Engineer", "Full-Time", "London, UK",
            [["Applied", -9], ["Interview", -4]],
            [{ daysFromNow: 2, time: "14:00", kind: "Technical" }], ["referral"]),
        make("Orbit Studio", "UI Engineer", "Contract", "Berlin, Germany",
            [["Applied", -12], ["Interview", -6]], [], ["companySite"]),
        make("Kavosh Tech", "Web Developer", "Full-Time", "Tehran, Iran",
            [["Applied", -20], ["Interview", -14], ["Offer", -3]], [], ["jobBoard", "Jobinja"]),
        make("Delta Systems", "Software Engineer", "Part-Time", "Remote",
            [["Applied", -25], ["Interview", -18], ["Rejected", -10]], [], ["email"]),
        make("Pixel Forge", "Junior Developer", "Internship", "Toronto, Canada",
            [["Applied", -15], ["Rejected", -8]]),
    ];
}
