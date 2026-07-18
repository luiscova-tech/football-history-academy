import fs from "node:fs";
import path from "node:path";
import { load } from "js-yaml";

export default function HomePage() {
  const competitionPath = path.join(
    process.cwd(),
    "content",
    "world-cup",
    "competition.yaml"
  );

  const competition = load(
    fs.readFileSync(competitionPath, "utf8")
  ) as {
    title: {
      es: string;
    };
    description: {
      es: string;
    };
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-4 p-8">
      <h1 className="text-4xl font-bold">
        {competition.title.es}
      </h1>

      <p className="text-lg text-gray-600">
        {competition.description.es}
      </p>
    </main>
  );
}