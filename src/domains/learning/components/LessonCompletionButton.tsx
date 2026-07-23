"use client";

import { useState } from "react";

import { Button, Text } from "@/design-system";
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
      <div className="rounded-2xl border p-4">
        <Text>Lección completada. XP guardado.</Text>
      </div>
    );
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={handleComplete}
      disabled={loading}
    >
      {loading ? "Guardando..." : "Marcar como completada"}
    </Button>
  );
}