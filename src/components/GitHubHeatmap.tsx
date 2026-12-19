"use client";

import { useEffect, useState } from "react";
import GitHubCalendar from "react-github-calendar";
import { GITHUB_USERNAME } from "@/data/portfolio";

export function GitHubHeatmap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#141416] p-4 sm:p-5 overflow-x-auto">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#8a8a93]">
          GitHub Activity
        </span>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] text-[#8a8a93] hover:text-[#f4f4f5] transition-colors"
        >
          @{GITHUB_USERNAME}
        </a>
      </div>
      {mounted ? (
        <div className="min-w-[540px] flex justify-center text-[#8a8a93]">
          <GitHubCalendar
            username={GITHUB_USERNAME}
            colorScheme="dark"
            blockSize={10}
            blockMargin={3}
            fontSize={11}
            theme={{
              dark: ["#1c1c1f", "#1e3a2a", "#25583a", "#2f7a4d", "#4ade80"],
            }}
          />
        </div>
      ) : (
        <div className="h-[118px] w-full rounded-lg bg-[#0b0b0c]/60 border border-white/[0.05] flex items-center justify-center text-xs text-[#8a8a93]">
          Loading contributions…
        </div>
      )}
    </div>
  );
}
