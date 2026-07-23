"use client";

import { useEffect, useState } from "react";

import { ProgressCard } from "@/design-system";
import { ProgressRepository } from "@/infrastructure/progress";

interface CompetitionProgressProps {
  competitionId: string;
  totalLessons: number;
}

export default function CompetitionProgress({
  competitionId,
  totalLessons,
}: CompetitionProgressProps) {
  const [completedLessons, setCompletedLessons] = useState(0);
  const [totalXP, setTotalXP] = useState(0);

  useEffect(() => {
    const repository = new ProgressRepository();
    let mounted = true;

    const loadSummary = () => {
      repository.getCompetitionSummary(competitionId).then((summary) => {
        if (!mounted) {
          return;
        }

        setCompletedLessons(summary.totalCompletedLessons);
        setTotalXP(summary.totalXP);
      });
    };

    loadSummary();

    const handleProgressUpdate = () => {
      loadSummary();
    };

    window.addEventListener("progress-updated", handleProgressUpdate);

    return () => {
      mounted = false;
      window.removeEventListener("progress-updated", handleProgressUpdate);
    };
  }, [competitionId]);

  return (
    <ProgressCard
      completedLessons={completedLessons}
      totalLessons={totalLessons}
      totalXP={totalXP}
      title="Tu progreso en esta competición"
    />
  );
}