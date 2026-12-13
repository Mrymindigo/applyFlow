"use client";

import { useState, useEffect } from "react";
import { DayPicker } from "@daypicker/react";
import { DayPicker as PersianDayPicker, faIR } from "@daypicker/persian";
import { FiCalendar, FiChevronDown } from "react-icons/fi";
import "@daypicker/react/style.css";

import { useI18n } from "@/context/LocaleContext";
import { Locale } from "@/types/enums/Locale";
import { formatDateObject } from "@/utils/date";

export default function HeaderCalendar() {
    const { dict, locale } = useI18n();
    const [selectedDate, setSelectedDate] = useState<Date | undefined>();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setSelectedDate(new Date());
    }, []);

    return (
        <div className="relative">
            {/* Calendar Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text-primary shadow-sm transition hover:bg-primary-light"
            >
                <FiCalendar size={18} className="text-primary" />

                <span>
                    {selectedDate ? formatDateObject(selectedDate, locale) : dict.common.today}
                </span>

                <FiChevronDown
                    size={16}
                    className={`text-text-secondary transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {/* Calendar Popup: Jalali calendar for Persian, Gregorian for English */}
            {isOpen && (
                <div  className="absolute end-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-border bg-surface p-4 shadow-xl max-sm:fixed max-sm:left-1/2 max-sm:right-auto max-sm:top-20 max-sm:w-[calc(100vw-2rem)] max-sm:max-w-[340px] max-sm:-translate-x-1/2">
                    {locale === Locale.Fa ? (
                        <PersianDayPicker
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            defaultMonth={selectedDate}
                        />
                    ) : (
                        <DayPicker
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            defaultMonth={selectedDate}
                        />
                    )}

                    <div className="mt-2 flex justify-end border-t border-border pt-2">
                        <button
                            onClick={() => {
                                setSelectedDate(new Date());
                                setIsOpen(false);
                            }}
                            className="rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary-light"
                        >
                            {dict.common.today}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
