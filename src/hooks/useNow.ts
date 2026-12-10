"use client";

import { useEffect, useState } from "react";
import { nowLocalISO } from "@/utils/date";

/**
 * Current local time as YYYY-MM-DDTHH:mm.
 * Starts as null so server and first client render match, then refreshes once a minute.
 */
export function useNow(): string | null {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setNow(nowLocalISO());
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return now;
}
