import { Progress } from "../types";

export interface ProgressSummary {
  completedLessonIds: string[];
  totalCompletedLessons: number;
  totalXP: number;
}

export interface LessonCompletionInput {
  competitionId: string;
  lessonId: string;
  completedAt?: Date;
  score?: number;
  earnedXP: number;
}

export class ProgressService {
  getEmptyProgress(): Progress[] {
    return [];
  }

  getProgressForLesson(
    progress: Progress[],
    competitionId: string,
    lessonId: string
  ): Progress | undefined {
    return progress.find(
      (item) =>
        item.competitionId === competitionId && item.lessonId === lessonId
    );
  }

  isLessonCompleted(
    progress: Progress[],
    competitionId: string,
    lessonId: string
  ): boolean {
    const lessonProgress = this.getProgressForLesson(
      progress,
      competitionId,
      lessonId
    );

    return lessonProgress?.completed ?? false;
  }

  completeLesson(
    progress: Progress[],
    input: LessonCompletionInput
  ): Progress[] {
    const updatedProgress: Progress = {
      competitionId: input.competitionId,
      lessonId: input.lessonId,
      completed: true,
      completedAt: input.completedAt ?? new Date(),
      score: input.score,
      earnedXP: Number.isFinite(input.earnedXP) ? input.earnedXP : 0,
    };

    return this.upsertProgress(progress, updatedProgress);
  }

  updateLessonScore(
    progress: Progress[],
    competitionId: string,
    lessonId: string,
    score: number
  ): Progress[] {
    const existingProgress = this.getProgressForLesson(
      progress,
      competitionId,
      lessonId
    );

    if (!existingProgress) {
      return progress;
    }

    const updatedProgress: Progress = {
      ...existingProgress,
      score,
    };

    return this.upsertProgress(progress, updatedProgress);
  }

  getCompletedLessonIds(
    progress: Progress[],
    competitionId: string
  ): string[] {
    return progress
      .filter(
        (item) =>
          item.completed && item.competitionId === competitionId
      )
      .map((item) => item.lessonId);
  }

  getTotalCompletedLessons(
    progress: Progress[],
    competitionId: string
  ): number {
    return this.getCompletedLessonIds(progress, competitionId).length;
  }

  getTotalXP(progress: Progress[], competitionId: string): number {
    return progress
      .filter((item) => item.competitionId === competitionId)
      .reduce((total, item) => total + (Number.isFinite(item.earnedXP) ? item.earnedXP : 0), 0);
  }

  getSummary(
    progress: Progress[],
    competitionId: string
  ): ProgressSummary {
    return {
      completedLessonIds: this.getCompletedLessonIds(progress, competitionId),
      totalCompletedLessons: this.getTotalCompletedLessons(
        progress,
        competitionId
      ),
      totalXP: this.getTotalXP(progress, competitionId),
    };
  }

  private upsertProgress(
    progress: Progress[],
    updatedProgress: Progress
  ): Progress[] {
    const existingIndex = progress.findIndex(
      (item) =>
        item.competitionId === updatedProgress.competitionId &&
        item.lessonId === updatedProgress.lessonId
    );

    if (existingIndex === -1) {
      return [...progress, updatedProgress];
    }

    const nextProgress = [...progress];
    nextProgress[existingIndex] = updatedProgress;

    return nextProgress;
  }
}