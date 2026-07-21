import { ReactNode } from "react";

import {
  Button,
  Card,
  Container,
  Heading,
  Section,
  Text,
} from "@/design-system";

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
    <Container className="min-h-screen py-8">
      <Button
        href={`/competition/${competitionId}`}
        variant="ghost"
        size="sm"
      >
        ← Volver a las lecciones
      </Button>

      <Section className="pt-8">
        <header className="mb-10">
          <Heading level={1}>{title}</Heading>

          {description && <Text className="mt-4">{description}</Text>}
        </header>

        <Card>
          <article className="prose prose-lg max-w-none">
            {children}
          </article>
        </Card>
      </Section>

      <div className="mt-12 border-t pt-8">
        <LessonNavigation
          competitionId={competitionId}
          previousLessonId={previousLessonId}
          nextLessonId={nextLessonId}
        />
      </div>
    </Container>
  );
}