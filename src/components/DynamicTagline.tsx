"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

export function DynamicTagline() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const items = portfolio.taglines;
    if (!items || items.length <= 1) return;

    const interval = setInterval(() => {
      setVisible(false);
      const timeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % items.length);
        setVisible(true);
      }, 220);
      return () => clearTimeout(timeout);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <p
      className={`mt-1 text-xs tracking-[0.12em] uppercase text-[#8a8a93] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {portfolio.taglines[index]}
    </p>
  );
}
