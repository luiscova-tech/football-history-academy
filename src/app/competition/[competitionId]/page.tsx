import {
  Button,
  Card,
  Container,
  Heading,
  Section,
  Text,
} from "@/design-system";

import {
  getCompetitionOverview,
  getLesson,
  getLessons,
} from "@/infrastructure/content/discovery";

import CompetitionProgress from "@/domains/learning/components/CompetitionProgress";
import { CompetitionHero } from "@/domains/learning/components/CompetitionHero";
import { CompetitionHubTabs } from "@/domains/learning/components/CompetitionHubTabs";
import { CompetitionPath } from "@/domains/learning/components/CompetitionPath";
import {
  CompetitionLibrary,
  LibraryItem,
} from "@/domains/learning/components/CompetitionLibrary";
import { TimelinePreview } from "@/domains/learning/components/TimelinePreview";

interface Props {
  params: Promise<{
    competitionId: string;
  }>;
}

function safeNumber(value: unknown): number {
  const numberValue = typeof value === "number" ? value : Number(value);

  return Number.isFinite(numberValue) ? numberValue : 0;
}

function TopicCard({
  index,
  title,
  description,
}: {
  index: number;
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-[rgba(11,61,43,0.08)] bg-cream-muted p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pitch text-sm font-semibold text-cream">
          {index}
        </div>

        <div className="min-w-0">
          <Heading level={4}>{title}</Heading>

          {description ? (
            <Text className="mt-2 max-w-prose text-muted">{description}</Text>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default async function CompetitionPage({ params }: Props) {
  const { competitionId } = await params;

  const overview = await getCompetitionOverview(competitionId);
  const lessons = await getLessons(competitionId);

  const fullLessons = await Promise.all(
    lessons.map((lesson) => getLesson(competitionId, lesson.id))
  );

  const totalXP = fullLessons.reduce(
    (sum, lesson) => sum + safeNumber(lesson.xpReward),
    0
  );

  const totalMinutes = fullLessons.reduce(
    (sum, lesson) => sum + safeNumber(lesson.estimatedMinutes),
    0
  );

  const libraryItems: LibraryItem[] = fullLessons.map((lesson) => {
    const isVideo = Boolean(lesson.media?.video?.url);

    return {
      href: `/competition/${competitionId}/lesson/${lesson.slug}`,
      title: lesson.title,
      kind: isVideo ? "video" : "article",
      typeLabel: `${isVideo ? "Video" : "Lectura"} · ${lesson.estimatedMinutes} min`,
    };
  });

  return (
    <Container className="min-h-screen py-6 lg:py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <Button href="/" variant="ghost" size="sm" className="w-fit">
          ← Inicio
        </Button>

        <Section className="pt-0">
          <div className="space-y-8">
            {overview ? (
              <CompetitionHero
                competitionId={competitionId}
                eyebrow={overview.hero.eyebrow}
                title={overview.hero.title}
                subtitle={
                  overview.hero.subtitle ??
                  `${lessons.length} lecciones`
                }
                description={overview.hero.description}
                imageSrc={overview.hero.imageSrc}
                imageAlt={overview.hero.imageAlt}
                fact={overview.hero.fact}
                stats={[
                  { label: "Lecciones", value: String(lessons.length) },
                  { label: "Tiempo", value: `${totalMinutes} min` },
                  { label: "XP", value: String(totalXP) },
                ]}
              />
            ) : null}

            <div className="grid gap-6 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
                <CompetitionProgress
                  competitionId={competitionId}
                  totalLessons={lessons.length}
                />

                {overview?.overview ? (
                  <Card className="space-y-8">
                    <div className="space-y-3">
                      <Text
                        variant="caption"
                        className="uppercase tracking-[0.22em] text-gold"
                      >
                        Panorama
                      </Text>

                      <Heading level={2}>{overview.overview.title}</Heading>

                      {overview.overview.description ? (
                        <Text className="max-w-prose text-muted">
                          {overview.overview.description}
                        </Text>
                      ) : null}
                    </div>

                    {overview.learningPath?.items?.length ? (
                      <div className="space-y-4">
                        <Text
                          variant="caption"
                          className="uppercase tracking-[0.22em] text-gold"
                        >
                          {overview.learningPath.title}
                        </Text>

                        <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                          {overview.learningPath.items.map((item, index) => (
                            <div
                              key={`${item}-${index}`}
                              className="flex items-center gap-3 rounded-2xl border border-[rgba(11,61,43,0.08)] bg-cream-muted px-4 py-3"
                            >
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pitch text-sm font-semibold text-cream">
                                {index + 1}
                              </div>
                              <Text className="min-w-0 truncate text-ink">
                                {item}
                              </Text>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {overview.studyTopics?.items?.length ? (
                      <div className="space-y-4">
                        <Text
                          variant="caption"
                          className="uppercase tracking-[0.22em] text-gold"
                        >
                          {overview.studyTopics.title}
                        </Text>

                        <div className="grid gap-3 xl:grid-cols-2">
                          {overview.studyTopics.items.map((item, index) => (
                            <TopicCard
                              key={item.label}
                              index={index + 1}
                              title={item.label}
                              description={item.description}
                            />
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </Card>
                ) : null}
              </div>

              <div className="space-y-6">
                <Card>
                  <CompetitionHubTabs
                    ruta={
                      <CompetitionPath
                        competitionId={competitionId}
                        lessons={lessons.map((lesson, index) => ({
                          id: lesson.id,
                          slug: lesson.slug,
                          title: lesson.title,
                          order: index + 1,
                        }))}
                      />
                    }
                    biblioteca={<CompetitionLibrary items={libraryItems} />}
                  />
                </Card>

                {overview ? (
                  <TimelinePreview
                    title={overview.timeline.title}
                    subtitle={overview.timeline.subtitle}
                    events={overview.timeline.events}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </Section>
      </div>
    </Container>
  );
}
