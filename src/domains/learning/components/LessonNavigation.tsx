import { Button } from "@/design-system";

interface LessonNavigationProps {
  competitionId: string;
  previousLessonId?: string;
  nextLessonId?: string;
}

export default function LessonNavigation({
  competitionId,
  previousLessonId,
  nextLessonId,
}: LessonNavigationProps) {
  return (
    <nav className="mt-10 flex justify-between">
      <div>
        {previousLessonId && (
          <Button
            variant="secondary"
            href={`/competition/${competitionId}/lesson/${previousLessonId}`}
          >
            ← Anterior
          </Button>
        )}
      </div>

      <div>
        {nextLessonId && (
          <Button
            variant="secondary"
            href={`/competition/${competitionId}/lesson/${nextLessonId}`}
          >
            Siguiente →
          </Button>
        )}
      </div>
    </nav>
  );
}