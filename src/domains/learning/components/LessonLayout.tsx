import { ReactNode } from "react";
import Link from "next/link";

import LessonNavigation from "./LessonNavigation";

interface LessonLayoutProps {
  competitionId: string;
  title: string;
  description?: string;
  previousLessonId?: string;
  nextLessonId?: string;
  children: ReactNode;
}

export default function LessonLayout({
  competitionId,
  title,
  description,
  previousLessonId,
  nextLessonId,
  children,
}: LessonLayoutProps) {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-8">
      <Link
        href={`/competition/${competitionId}`}
        className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline"
      >
        ← Volver a las lecciones
      </Link>

      <header className="mt-8 mb-10">
        <h1 className="text-4xl font-bold tracking-tight">
          {title}
        </h1>

        {description && (
          <p className="mt-4 text-lg leading-7 text-gray-600">
            {description}
          </p>
        )}
      </header>

      <article className="prose prose-lg max-w-none">
        {children}
      </article>

      <div className="mt-12 border-t pt-8">
        <LessonNavigation
          competitionId={competitionId}
          previousLessonId={previousLessonId}
          nextLessonId={nextLessonId}
        />
      </div>
    </main>
  );
}