"use client";

import { useState } from "react";

import { Button, Text } from "@/design-system";
import { CheckIcon } from "@/design-system/icons";
import { ProgressRepository } from "@/infrastructure/progress";

interface LessonCompletionButtonProps {
  competitionId: string;
  lessonId: string;
  xpReward: number;
}

export default function LessonCompletionButton({
  competitionId,
  lessonId,
  xpReward,
}: LessonCompletionButtonProps) {
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleComplete() {
    setLoading(true);

    try {
      const repository = new ProgressRepository();

      await repository.completeLesson({
        competitionId,
        lessonId,
        earnedXP: xpReward,
      });

      window.dispatchEvent(new Event("progress-updated"));
      setCompleted(true);
    } finally {
      setLoading(false);
    }
  }

  if (completed) {
    return (
      <div className="flex items-center gap-2 rounded-2xl border border-[rgba(11,61,43,0.08)] bg-white p-4">
        <CheckIcon size={19} className="text-success" />
        <Text className="text-ink">Lección completada. XP guardado.</Text>
      </div>
    );
  }

  return (
    <Button variant="primary" onClick={handleComplete} disabled={loading}>
      {loading ? "Guardando..." : "Marcar como completada"}
    </Button>
  );
}
