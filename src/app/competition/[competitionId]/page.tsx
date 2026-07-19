import Link from "next/link";
import { getCompetitions, getLessons } from "@/infrastructure/content/discovery";

interface Props {
  params: Promise<{
    competitionId: string;
  }>;
}

export default async function CompetitionPage({ params }: Props) {
  const { competitionId } = await params;

  const competitions = await getCompetitions();
  const competition = competitions.find((c) => c.id === competitionId);

  const lessons = await getLessons(competitionId);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline"
      >
        ← Inicio
      </Link>

      <header className="mt-8 mb-10">
        <h1 className="text-4xl font-bold tracking-tight">
          {competition?.title ?? competitionId}
        </h1>

        {competition?.description && (
          <p className="mt-4 text-lg leading-7 text-gray-600">
            {competition.description}
          </p>
        )}
      </header>

      <section className="space-y-4">
        {lessons.map((lesson, index) => (
          <Link
            key={lesson.id}
            href={`/competition/${competitionId}/lesson/${lesson.slug}`}
            className="block rounded-xl border p-5 transition hover:bg-gray-50"
          >
            <div className="text-sm font-medium text-gray-500">
              Lección {index + 1}
            </div>

            <h2 className="mt-1 text-xl font-semibold">
              {lesson.title}
            </h2>
          </Link>
        ))}
      </section>
    </main>
  );
}