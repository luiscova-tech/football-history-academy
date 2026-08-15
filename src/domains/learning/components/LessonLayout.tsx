import { ReactNode } from "react";

import { Button, Container, Section } from "@/design-system";
import { ChevronLeftIcon } from "@/design-system/icons";

import LessonNavigation from "./LessonNavigation";

interface LessonLayoutProps {
  competitionId: string;
  previousLessonId?: string;
  nextLessonId?: string;
  children: ReactNode;
}

export default function LessonLayout({
  competitionId,
  previousLessonId,
  nextLessonId,
  children,
}: LessonLayoutProps) {
  return (
    <Container className="min-h-screen py-8">
      <Button
        href={`/competition/${competitionId}`}
        variant="ghost"
        size="sm"
        className="gap-1.5"
      >
        <ChevronLeftIcon size={16} />
        Volver a las lecciones
      </Button>

      <Section className="pt-8">
        <div className="space-y-6">{children}</div>
      </Section>

      <div className="mt-12 border-t border-[rgba(11,61,43,0.1)] pt-8">
        <LessonNavigation
          competitionId={competitionId}
          previousLessonId={previousLessonId}
          nextLessonId={nextLessonId}
        />
      </div>
    </Container>
  );
}
