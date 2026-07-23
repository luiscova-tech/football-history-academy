import {
  Button,
  Card,
  Container,
  Heading,
  LinkCard,
  Section,
  Text,
} from "@/design-system";

import {
  getCompetitionOverview,
  getLessons,
} from "@/infrastructure/content/discovery";

import CompetitionProgress from "@/domains/learning/components/CompetitionProgress";
import { CompetitionHero } from "@/domains/learning/components/CompetitionHero";
import { TimelinePreview } from "@/domains/learning/components/TimelinePreview";

interface Props {
  params: Promise<{
    competitionId: string;
  }>;
}

const difficultyLabels = {
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzado",
} as const;

function safeNumber(value: unknown): number {
  const numberValue =
    typeof value === "number" ? value : Number(value);

  return Number.isFinite(numberValue) ? numberValue : 0;
}

export default async function CompetitionPage({
  params,
}: Props) {
  const { competitionId } = await params;

  const overview = await getCompetitionOverview(competitionId);
  const lessons = await getLessons(competitionId);

  const totalXP = lessons.reduce(
    (sum, lesson) => sum + safeNumber(lesson.xpReward),
    0
  );

  const totalMinutes = lessons.reduce(
    (sum, lesson) => sum + safeNumber(lesson.estimatedMinutes),
    0
  );

  return (
    <Container className="min-h-screen py-8">
      <Button href="/" variant="ghost" size="sm">
        ← Inicio
      </Button>

      <Section className="pt-6">
        <div className="space-y-8">
          {overview && (
            <CompetitionHero
              eyebrow={overview.hero.eyebrow}
              title={overview.hero.title}
              subtitle={overview.hero.subtitle}
              description={overview.hero.description}
              imageSrc={overview.hero.imageSrc}
              imageAlt={overview.hero.imageAlt}
              fact={overview.hero.fact}
              stats={[
                {
                  label: "Lecciones",
                  value: String(lessons.length),
                },
                {
                  label: "Tiempo",
                  value: `${totalMinutes} min`,
                },
                {
                  label: "XP",
                  value: String(totalXP),
                },
              ]}
            />
          )}

          <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
            <div className="space-y-6">
              <CompetitionProgress
                competitionId={competitionId}
                totalLessons={lessons.length}
              />

              {overview?.overview && (
                <Card className="space-y-6">
                  <div className="space-y-2">
                    <Heading level={2}>
                      {overview.overview.title}
                    </Heading>

                    {overview.overview.description && (
                      <Text>{overview.overview.description}</Text>
                    )}
                  </div>

                  {overview.learningPath?.items?.length ? (
                    <div className="space-y-3">
                      <Text
                        variant="caption"
                        className="font-semibold uppercase tracking-wide"
                      >
                        {overview.learningPath.title}
                      </Text>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {overview.learningPath.items.map((item, index) => (
                          <div
                            key={`${item}-${index}`}
                            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-semibold text-teal-700">
                              {index + 1}
                            </div>
                            <Text className="min-w-0 truncate">{item}</Text>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {overview.studyTopics && overview.studyTopics.items.length > 0 && (
                    <div className="space-y-3">
                      <Text
                        variant="caption"
                        className="font-semibold uppercase tracking-wide"
                      >
                        {overview.studyTopics.title}
                      </Text>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {overview.studyTopics.items.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                          >
                            <Heading level={3}>{item.label}</Heading>

                            {item.description && (
                              <Text className="mt-2">
                                {item.description}
                              </Text>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              )}
            </div>

            {overview && (
              <TimelinePreview
                title={overview.timeline.title}
                subtitle={overview.timeline.subtitle}
                events={overview.timeline.events}
              />
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <Heading level={2}>Lecciones</Heading>

                <Text className="mt-2">
                  Completa las lecciones en orden para dominar la historia de la competición.
                </Text>
              </div>

              <Text variant="caption">{lessons.length} módulos</Text>
            </div>

            <div className="grid gap-4">
              {lessons.map((lesson, index) => (
                <LinkCard
                  key={lesson.id}
                  href={`/competition/${competitionId}/lesson/${lesson.slug}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <Text variant="caption">
                        Lección {index + 1}
                      </Text>

                      <Heading level={2}>
                        {lesson.title}
                      </Heading>

                      {lesson.description && (
                        <Text>{lesson.description}</Text>
                      )}
                    </div>

                    <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                      {safeNumber(lesson.xpReward)} XP
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">
                      {difficultyLabels[lesson.difficulty]}
                    </span>

                    <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">
                      {safeNumber(lesson.estimatedMinutes)} min
                    </span>
                  </div>
                </LinkCard>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}