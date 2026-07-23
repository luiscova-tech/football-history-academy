import { getLesson } from "@/infrastructure/content/discovery";
import { renderMDX } from "@/infrastructure/content/mdx";
import LessonLayout from "@/domains/learning/components/LessonLayout";
import LessonExperience from "@/domains/learning/components/LessonExperience";

interface Props {
  params: Promise<{
    competitionId: string;
    lessonId: string;
  }>;
}

export default async function LessonPage({ params }: Props) {
  const { competitionId, lessonId } = await params;

  const lesson = await getLesson(competitionId, lessonId);
  const content = await renderMDX(lesson.content);

  return (
    <LessonLayout
      competitionId={competitionId}
      previousLessonId={lesson.previousLessonId}
      nextLessonId={lesson.nextLessonId}
    >
      <LessonExperience
        competitionId={competitionId}
        lesson={lesson}
        content={content}
      />
    </LessonLayout>
  );
}