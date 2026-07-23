import { Lesson, Progress } from "@/domains/learning/types";
import {
  ProgressService,
  ProgressSummary,
} from "@/domains/learning/services/ProgressService";

import { LocalProgressStorage } from "./LocalProgressStorage";
import { ProgressStorage } from "./ProgressStorage";

export interface CompleteLessonInput {
  competitionId: string;
  lesson: Lesson;
  completedAt?: Date;
  score?: number;
  earnedXP?: number;
}

export class ProgressRepository {
  constructor(
    private readonly storage: ProgressStorage = new LocalProgressStorage(),
    private readonly service: ProgressService = new ProgressService()
  ) {}

  load(): Promise<Progress[]> {
    return this.storage.load();
  }

  save(progress: Progress[]): Promise<void> {
    return this.storage.save(progress);
  }

  clear(): Promise<void> {
    return this.storage.clear();
  }

  async loadCompetitionProgress(
    competitionId: string
  ): Promise<Progress[]> {
    const currentProgress = await this.storage.load();

    return currentProgress.filter(
      (item) => item.competitionId === competitionId
    );
  }

  async completeLesson(
    input: CompleteLessonInput
  ): Promise<Progress[]> {
    const currentProgress = await this.storage.load();
    const nextProgress = this.service.completeLesson(currentProgress, input);

    await this.storage.save(nextProgress);

    return nextProgress;
  }

  async updateLessonScore(
    competitionId: string,
    lessonId: string,
    score: number
  ): Promise<Progress[]> {
    const currentProgress = await this.storage.load();
    const nextProgress = this.service.updateLessonScore(
      currentProgress,
      competitionId,
      lessonId,
      score
    );

    await this.storage.save(nextProgress);

    return nextProgress;
  }

  async isLessonCompleted(
    competitionId: string,
    lessonId: string
  ): Promise<boolean> {
    const currentProgress = await this.storage.load();

    return this.service.isLessonCompleted(
      currentProgress,
      competitionId,
      lessonId
    );
  }

  async getCompetitionSummary(
    competitionId: string
  ): Promise<ProgressSummary> {
    const currentProgress = await this.storage.load();

    return this.service.getSummary(currentProgress, competitionId);
  }
}