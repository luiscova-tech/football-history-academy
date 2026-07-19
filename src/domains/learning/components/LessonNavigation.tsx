import Link from "next/link";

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
          <Link
            href={`/competition/${competitionId}/lesson/${previousLessonId}`}
            className="rounded-lg border px-4 py-2 hover:bg-gray-50"
          >
            ← Anterior
          </Link>
        )}
      </div>

      <div>
        {nextLessonId && (
          <Link
            href={`/competition/${competitionId}/lesson/${nextLessonId}`}
            className="rounded-lg border px-4 py-2 hover:bg-gray-50"
          >
            Siguiente →
          </Link>
        )}
      </div>
    </nav>
  );
}