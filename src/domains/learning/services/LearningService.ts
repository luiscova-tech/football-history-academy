import { Competition, Lesson } from "../types";

export class LearningService {
  getLessons(competition: Competition): Lesson[] {
    return competition.lessons;
  }

  getLessonById(
    competition: Competition,
    lessonId: string
  ): Lesson | undefined {
    return competition.lessons.find((lesson) => lesson.id === lessonId);
  }
}