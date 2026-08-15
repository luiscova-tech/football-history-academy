"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Text } from "@/design-system";
import { CheckIcon, LockIcon, PlayIcon } from "@/design-system/icons";
import { ProgressRepository } from "@/infrastructure/progress";

export interface PathLesson {
  id: string;
  slug: string;
  title: string;
  order: number;
}

interface CompetitionPathProps {
  competitionId: string;
  lessons: PathLesson[];
}

type NodeStatus = "done" | "current" | "locked";

function nodeStyles(status: NodeStatus) {
  switch (status) {
    case "done":
      return "bg-pitch-light text-cream";
    case "current":
      return "bg-gold text-pitch shadow-[0_0_0_5px_rgba(201,154,46,0.22)]";
    case "locked":
    default:
      return "border-2 border-[rgba(11,61,43,0.15)] bg-cream-muted text-faint";
  }
}

export function CompetitionPath({ competitionId, lessons }: CompetitionPathProps) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const repository = new ProgressRepository();
    let mounted = true;

    const load = () => {
      repository.getCompetitionSummary(competitionId).then((summary) => {
        if (mounted) setCompletedIds(summary.completedLessonIds);
      });
    };

    load();

    window.addEventListener("progress-updated", load);
    return () => {
      mounted = false;
      window.removeEventListener("progress-updated", load);
    };
  }, [competitionId]);

  const firstIncompleteIndex = lessons.findIndex(
    (lesson) => !completedIds.includes(lesson.id)
  );

  if (!lessons.length) {
    return (
      <Text variant="caption" className="px-1 py-6">
        Todavía no hay lecciones para esta competición.
      </Text>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 py-2">
      {lessons.map((lesson, index) => {
        const left = index % 2 === 0;
        const status: NodeStatus = completedIds.includes(lesson.id)
          ? "done"
          : index === firstIncompleteIndex
            ? "current"
            : "locked";

        return (
          <div
            key={lesson.id}
            className={`flex py-2.5 ${left ? "justify-start" : "justify-end"}`}
          >
            <Link
              href={`/competition/${competitionId}/lesson/${lesson.slug}`}
              className={`flex max-w-[80%] items-center gap-3.5 ${left ? "flex-row" : "flex-row-reverse"}`}
            >
              <div
                className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full ${nodeStyles(status)}`}
              >
                {status === "done" && <CheckIcon size={20} />}
                {status === "current" && <PlayIcon size={18} />}
                {status === "locked" && <LockIcon size={17} />}
              </div>

              <div>
                <div className="text-[11.5px] font-semibold text-faint">
                  Lección {lesson.order}
                </div>
                <div className="font-oswald text-[14.5px] font-semibold text-ink">
                  {lesson.title}
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
