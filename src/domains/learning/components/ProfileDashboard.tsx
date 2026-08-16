"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Heading, Text } from "@/design-system";
import { SettingsIcon } from "@/design-system/icons";
import { ProgressRepository } from "@/infrastructure/progress";
import {
  ProgressService,
  ProgressSummary,
} from "@/domains/learning/services/ProgressService";
import { Progress } from "@/domains/learning/types";

import { BottomNav } from "./BottomNav";
import {
  PLACEHOLDER_ACCURACY_PERCENT,
  PLACEHOLDER_STREAK_DAYS,
} from "../config/placeholders";
import { getLevelInfo } from "../config/level";

export interface ProfileCompetition {
  id: string;
  title: string;
  totalLessons: number;
}

interface ProfileDashboardProps {
  userName: string;
  competitions: ProfileCompetition[];
}

const EMPTY_SUMMARY: ProgressSummary = {
  completedLessonIds: [],
  totalCompletedLessons: 0,
  totalXP: 0,
};

function StatTile({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="flex-1 rounded-2xl border border-[rgba(11,61,43,0.08)] bg-white p-3.5 text-center">
      <div className="font-oswald text-xl font-bold text-pitch">{value}</div>
      <div className="mt-0.5 text-[11px] text-faint">{label}</div>
    </div>
  );
}

export function ProfileDashboard({ userName, competitions }: ProfileDashboardProps) {
  const [summaries, setSummaries] = useState<Record<string, ProgressSummary>>({});

  useEffect(() => {
    const repository = new ProgressRepository();
    const service = new ProgressService();
    let mounted = true;

    const load = async () => {
      const progress: Progress[] = await repository.load();
      if (!mounted) return;

      const next: Record<string, ProgressSummary> = {};
      for (const competition of competitions) {
        next[competition.id] = service.getSummary(progress, competition.id);
      }
      setSummaries(next);
    };

    load();

    window.addEventListener("progress-updated", load);
    return () => {
      mounted = false;
      window.removeEventListener("progress-updated", load);
    };
    // competitions is derived from server-fetched content and stable per page load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalXP = competitions.reduce(
    (sum, competition) => sum + (summaries[competition.id]?.totalXP ?? 0),
    0
  );

  const totalCompletedLessons = competitions.reduce(
    (sum, competition) =>
      sum + (summaries[competition.id]?.totalCompletedLessons ?? 0),
    0
  );

  const { level, title } = getLevelInfo(totalXP);
  const initial = userName.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="space-y-7 pb-24">
      <div className="relative flex flex-col items-center rounded-[20px] bg-gradient-to-b from-pitch to-pitch-mid px-6 py-8">
        <Link
          href="/settings"
          aria-label="Ajustes"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-cream/75 transition-colors hover:bg-white/10 hover:text-cream"
        >
          <SettingsIcon size={19} />
        </Link>

        <div className="mb-3 flex h-[74px] w-[74px] items-center justify-center rounded-full bg-gold">
          <span className="font-oswald text-2xl font-bold text-pitch">{initial}</span>
        </div>
        <div className="font-oswald text-lg font-bold text-cream">{userName}</div>
        <div className="mt-1 text-[12.5px] text-gold-light">
          Nivel {level} · {title}
        </div>
      </div>

      <div className="space-y-7">
        <div className="flex gap-2.5">
          <StatTile value={PLACEHOLDER_STREAK_DAYS} label="días de racha" />
          <StatTile value={totalCompletedLessons} label="lecciones" />
          <StatTile value={`${PLACEHOLDER_ACCURACY_PERCENT}%`} label="precisión" />
        </div>

        <div>
          <Heading level={3} className="mb-3">
            Progreso por competición
          </Heading>

          {competitions.length === 0 ? (
            <Text variant="caption">Todavía no hay competiciones publicadas.</Text>
          ) : (
            <div className="flex flex-col gap-4">
              {competitions.map((competition) => {
                const summary = summaries[competition.id] ?? EMPTY_SUMMARY;
                const percent = Math.round(
                  (summary.totalCompletedLessons /
                    Math.max(competition.totalLessons, 1)) *
                    100
                );

                return (
                  <div key={competition.id}>
                    <div className="mb-1.5 flex items-center justify-between text-[12.5px] text-muted">
                      <span>{competition.title}</span>
                      <span>{percent}%</span>
                    </div>
                    <div className="h-[7px] w-full overflow-hidden rounded-full bg-cream-muted">
                      <div
                        className="h-full rounded-full bg-gold"
                        style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <BottomNav active="perfil" />
    </div>
  );
}
