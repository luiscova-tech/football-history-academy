"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Card, Heading, ProgressBar, Text } from "@/design-system";
import {
  ChevronRightIcon,
  FlameIcon,
  PlayIcon,
  StarOutlineIcon,
} from "@/design-system/icons";
import { ProgressRepository } from "@/infrastructure/progress";

import { BottomNav } from "./BottomNav";
import { CompetitionBadge } from "./CompetitionBadge";
import { PLACEHOLDER_STREAK_DAYS } from "../config/placeholders";

export interface DashboardLesson {
  id: string;
  slug: string;
  title: string;
  order: number;
}

export interface DashboardCompetition {
  id: string;
  title: string;
  lessons: DashboardLesson[];
}

interface HomeDashboardProps {
  userName: string;
  competitions: DashboardCompetition[];
}

export function HomeDashboard({ userName, competitions }: HomeDashboardProps) {
  const [completedByCompetition, setCompletedByCompetition] = useState<
    Record<string, string[]>
  >({});
  const [totalXP, setTotalXP] = useState(0);

  useEffect(() => {
    const repository = new ProgressRepository();
    let mounted = true;

    const load = async () => {
      const progress = await repository.load();
      if (!mounted) return;

      const byCompetition: Record<string, string[]> = {};
      let xp = 0;

      for (const item of progress) {
        if (item.completed) {
          byCompetition[item.competitionId] = [
            ...(byCompetition[item.competitionId] ?? []),
            item.lessonId,
          ];
          xp += Number.isFinite(item.earnedXP) ? item.earnedXP : 0;
        }
      }

      setCompletedByCompetition(byCompetition);
      setTotalXP(xp);
    };

    load();

    window.addEventListener("progress-updated", load);
    return () => {
      mounted = false;
      window.removeEventListener("progress-updated", load);
    };
  }, []);

  const primaryCompetition = competitions[0];
  const primaryCompleted = primaryCompetition
    ? (completedByCompetition[primaryCompetition.id] ?? [])
    : [];
  const continueLesson = primaryCompetition?.lessons.find(
    (lesson) => !primaryCompleted.includes(lesson.id)
  );
  const continuePercent = primaryCompetition
    ? (primaryCompleted.length / Math.max(primaryCompetition.lessons.length, 1)) * 100
    : 0;

  return (
    <div className="space-y-8 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <Text variant="caption">Hola,</Text>
          <div className="font-oswald text-xl font-semibold text-ink">{userName}</div>
        </div>

        <div className="flex gap-2.5">
          <div className="flex items-center gap-1.5 rounded-full bg-cream-muted px-3 py-2">
            <FlameIcon size={15} className="text-gold" />
            <span className="font-oswald text-[13px] font-semibold text-ink">
              {PLACEHOLDER_STREAK_DAYS}
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-cream-muted px-3 py-2">
            <StarOutlineIcon size={14} className="text-pitch" />
            <span className="font-oswald text-[13px] font-semibold text-ink">{totalXP}</span>
          </div>
        </div>
      </div>

      {primaryCompetition && continueLesson ? (
        <Link
          href={`/competition/${primaryCompetition.id}/lesson/${continueLesson.slug}`}
          className="block rounded-[20px] bg-pitch p-6 transition hover:bg-pitch-mid"
        >
          <Text
            variant="caption"
            className="font-oswald font-semibold uppercase tracking-[0.08em] !text-gold-light"
          >
            Continuar aprendiendo
          </Text>
          <div className="mt-2 font-oswald text-lg font-semibold text-cream">
            {continueLesson.title}
          </div>
          <div className="mt-3.5">
            <ProgressBar
              value={continuePercent}
              trackColor="rgba(247,242,231,0.2)"
              fillColor="#C99A2E"
            />
          </div>
          <Text variant="caption" className="mt-2 !text-cream/65">
            Lección {continueLesson.order} de {primaryCompetition.lessons.length} · {primaryCompetition.title}
          </Text>
        </Link>
      ) : primaryCompetition ? (
        <Card className="!border-transparent !bg-pitch">
          <Text
            variant="caption"
            className="font-oswald font-semibold uppercase tracking-[0.08em] !text-gold-light"
          >
            {primaryCompetition.title}
          </Text>
          <div className="mt-2 font-oswald text-lg font-semibold text-cream">
            ¡Completaste todas las lecciones!
          </div>
        </Card>
      ) : null}

      <div>
        <Heading level={2} className="mb-3.5">
          Competiciones
        </Heading>

        <div className="flex flex-col gap-3">
          {competitions.map((competition) => {
            const completed = completedByCompetition[competition.id] ?? [];
            const percent = Math.round(
              (completed.length / Math.max(competition.lessons.length, 1)) * 100
            );

            return (
              <Link
                key={competition.id}
                href={`/competition/${competition.id}`}
                className="flex items-center gap-3.5 rounded-2xl border border-[rgba(11,61,43,0.08)] bg-white p-3.5 transition hover:border-[rgba(11,61,43,0.16)]"
              >
                <CompetitionBadge competitionId={competition.id} />

                <div className="min-w-0 flex-1">
                  <div className="font-oswald text-[14.5px] font-semibold text-ink">
                    {competition.title}
                  </div>
                  <div className="text-[12px] text-faint">{percent}% completado</div>
                </div>

                <ChevronRightIcon className="shrink-0 text-[#c7cbc3]" />
              </Link>
            );
          })}

          {competitions.length === 0 && (
            <Text variant="caption">Todavía no hay competiciones publicadas.</Text>
          )}
        </div>
      </div>

      {continueLesson && primaryCompetition ? (
        <div>
          <Heading level={2} className="mb-3.5">
            Práctica rápida
          </Heading>

          <Link
            href={`/competition/${primaryCompetition.id}/lesson/${continueLesson.slug}`}
            className="flex items-center gap-3.5 rounded-2xl bg-cream-muted p-4 transition hover:bg-[#e6ddc6]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold">
              <PlayIcon size={20} className="text-pitch" />
            </div>
            <div>
              <div className="font-oswald text-[14px] font-semibold text-ink">
                Quiz de la lección actual
              </div>
              <div className="text-[12px] text-faint">{continueLesson.title}</div>
            </div>
          </Link>
        </div>
      ) : null}

      <BottomNav active="inicio" />
    </div>
  );
}
