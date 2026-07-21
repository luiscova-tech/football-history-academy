import Link from "next/link";

import {
  Button,
  Container,
  Heading,
  LinkCard,
  Section,
  Text,
} from "@/design-system";

import {
  getCompetitions,
  getLessons,
} from "@/infrastructure/content/discovery";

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
    <Container className="min-h-screen py-8">
      <Button href="/" variant="ghost" size="sm">
        ← Inicio
      </Button>

      <Section className="pt-8">
        <header className="mb-10">
          <Heading level={1}>
            {competition?.title ?? competitionId}
          </Heading>

          {competition?.description && (
            <Text className="mt-4">
              {competition.description}
            </Text>
          )}
        </header>

        <section className="space-y-4">
          {lessons.map((lesson, index) => (
            <LinkCard
              key={lesson.id}
              href={`/competition/${competitionId}/lesson/${lesson.slug}`}
            >
              <Text variant="caption">
                Lección {index + 1}
              </Text>

              <Heading level={2} className="mt-2">
                {lesson.title}
              </Heading>
            </LinkCard>
          ))}
        </section>
      </Section>
    </Container>
  );
}