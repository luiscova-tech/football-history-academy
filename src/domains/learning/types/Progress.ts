export interface Progress {
  lessonId: string;
  completed: boolean;
  completedAt?: Date;
  score?: number;
  earnedXP: number;
}