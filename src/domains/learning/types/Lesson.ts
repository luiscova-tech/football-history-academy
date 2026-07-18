export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  xpReward: number;
  contentFile: string;
  quizFile: string;
  mediaFile: string;
}