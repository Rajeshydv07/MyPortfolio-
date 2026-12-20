"use client";

import { useState } from "react";
import { Home, Briefcase, FolderGit2, FileText, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";

type DockItem = {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  external?: boolean;
};

const DOCK_ITEMS: DockItem[] = [
  { id: "home", label: "About", href: "#top", icon: Home },
  { id: "projects", label: "Projects", href: "#projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  {
    id: "resume",
    label: "Resume",
    href: portfolio.resumeUrl,
    icon: FileText,
    external: true,
  },
  {
    id: "contact",
    label: "Email",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${portfolio.email}`,
    icon: Mail,
    external: true,
  },
];

export function BottomDock() {
  const [activeId, setActiveId] = useState<string>("home");

  return (
    <nav
      aria-label="Primary navigation dock"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-[#141416]/85 px-2.5 py-2 backdrop-blur-md">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              onClick={() => {
                if (!item.external && !item.href.startsWith("mailto:")) {
                  setActiveId(item.id);
                }
              }}
              aria-label={item.label}
              className={`group relative flex items-center justify-center rounded-xl transition-all duration-150 ${
                isActive
                  ? "gap-2 bg-white/10 px-3.5 py-2 text-[#f4f4f5]"
                  : "h-9 w-9 text-[#8a8a93] hover:bg-white/[0.06] hover:text-[#f4f4f5]"
              }`}
            >
              <Icon className="h-[16px] w-[16px] shrink-0" />
              {isActive ? (
                <span className="text-[11px] font-medium tracking-wide whitespace-nowrap">
                  {item.label}
                </span>
              ) : (
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/[0.08] bg-[#141416] px-2 py-1 text-[10px] tracking-wide text-[#f4f4f5] opacity-0 translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0">
                  {item.label}
                </span>
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
