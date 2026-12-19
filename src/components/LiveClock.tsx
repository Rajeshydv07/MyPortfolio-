"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

function formatIST(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: portfolio.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

export function LiveClock() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    setMounted(true);
    setTime(formatIST(new Date()));

    const interval = setInterval(() => {
      setTime(formatIST(new Date()));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="tabular-nums text-xs text-[#8a8a93]">
      {portfolio.location} · IST{mounted && time ? ` · ${time}` : ""}
    </span>
  );
}
