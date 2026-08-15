import { Progress } from "@/domains/learning/types";

import { ProgressStorage } from "./ProgressStorage";

const STORAGE_KEY = "football-history-academy.progress.v2";

type SerializedProgress = Partial<Omit<Progress, "completedAt">> & {
  completedAt?: string;
};

type ValidSerializedProgress = SerializedProgress & {
  competitionId: string;
  lessonId: string;
  completed: boolean;
  earnedXP: number;
};

function isValidProgressItem(
  item: SerializedProgress
): item is ValidSerializedProgress {
  return (
    typeof item.competitionId === "string" &&
    typeof item.lessonId === "string" &&
    typeof item.completed === "boolean" &&
    typeof item.earnedXP === "number" &&
    Number.isFinite(item.earnedXP)
  );
}

export class LocalProgressStorage implements ProgressStorage {
  async load(): Promise<Progress[]> {
    if (typeof window === "undefined") {
      return [];
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    try {
      const parsed = JSON.parse(raw) as SerializedProgress[];

      return parsed
        .filter(isValidProgressItem)
        .map((item) => ({
          ...item,
          completedAt: item.completedAt
            ? new Date(item.completedAt)
            : undefined,
        }));
    } catch {
      return [];
    }
  }

  async save(progress: Progress[]): Promise<void> {
    if (typeof window === "undefined") {
      return;
    }

    const serialized: SerializedProgress[] = progress.map((item) => ({
      ...item,
      completedAt: item.completedAt?.toISOString(),
    }));

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(serialized)
    );
  }

  async clear(): Promise<void> {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.removeItem(STORAGE_KEY);
  }
}