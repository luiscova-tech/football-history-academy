export interface Progress {
  competitionId: string;
  lessonId: string;
  completed: boolean;
  completedAt?: Date;
  score?: number;
  earnedXP: number;
}