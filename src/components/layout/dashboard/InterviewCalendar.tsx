

"use client";

import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function InterviewCalendar() {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    setDate(new Date());
  }, []);

  const changeDate = (days: number) => {
    setDate((prevDate) => {
      if (!prevDate) return prevDate;

      const newDate = new Date(prevDate);
      newDate.setDate(newDate.getDate() + days);

      return newDate;
    });
  };

  // تا زمانی که تاریخ در مرورگر دریافت نشده
  if (!date) return null;

  const isToday =
    date.toDateString() === new Date().toDateString();

  const formattedDate = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const weekday = date.toLocaleDateString("en-US", {
    weekday: "long",
  });

  return (
    <div className="flex items-center justify-between gap-4">
     <div className="flex gap-2">
       <p className="text-sm font-bold text-text-primary">
        {isToday ? "Today" : weekday}
      </p>
      <p className="text-sm font-medium text-text-muted">
         {formattedDate}
      </p>
     </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => changeDate(-1)}
          aria-label="Previous day"
          className="flex h-7 w-7 items-center justify-center rounded-md
          text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <FiChevronLeft size={15} />
        </button>

        <button
          onClick={() => changeDate(1)}
          aria-label="Next day"
          className="flex h-7 w-7 items-center justify-center rounded-md
          text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <FiChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
