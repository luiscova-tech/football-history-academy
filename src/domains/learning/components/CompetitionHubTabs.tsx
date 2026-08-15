"use client";

import { ReactNode, useState } from "react";

type Tab = "ruta" | "biblioteca";

interface CompetitionHubTabsProps {
  ruta: ReactNode;
  biblioteca: ReactNode;
}

export function CompetitionHubTabs({ ruta, biblioteca }: CompetitionHubTabsProps) {
  const [tab, setTab] = useState<Tab>("ruta");

  return (
    <div>
      <div className="flex gap-2">
        {(
          [
            ["ruta", "Ruta"],
            ["biblioteca", "Biblioteca"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 rounded-xl py-2.5 text-center font-oswald text-[13.5px] font-semibold transition-colors sm:flex-none sm:px-6 ${
              tab === key ? "bg-pitch text-cream" : "bg-cream-muted text-muted"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-2">
        {tab === "ruta" ? ruta : biblioteca}
      </div>
    </div>
  );
}
