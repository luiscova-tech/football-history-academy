import Link from "next/link";
import { getCompetitions } from "@/infrastructure/content/discovery";

export default async function HomePage() {
  const competitions = await getCompetitions();

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Football History Academy
      </h1>

      <div className="space-y-4">
        {competitions.map((competition) => (
          <Link
            key={competition.id}
            href={`/competition/${competition.id}`}
            className="block rounded-xl border p-4 transition hover:bg-gray-50"
          >
            <h2 className="text-xl font-semibold">
              {competition.title}
            </h2>

            {competition.description && (
              <p className="mt-2 text-gray-600">
                {competition.description}
              </p>
            )}
          </Link>
        ))}
      </div>
    </main>
  );
}