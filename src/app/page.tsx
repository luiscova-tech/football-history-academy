import {
  Card,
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

export default async function HomePage() {
  const competitions = await getCompetitions();

  const lessonCounts = await Promise.all(
    competitions.map(async (competition) => {
      const lessons = await getLessons(competition.id);
      return lessons.length;
    })
  );

  const totalCompetitions = competitions.length;
  const totalLessons = lessonCounts.reduce((sum, count) => sum + count, 0);

  return (
    <Container className="py-8">
      <Section className="pt-4">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Card className="space-y-5 border-teal-100">
            <span className="inline-flex w-fit items-center rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
              Aprende jugando
            </span>

            <div className="space-y-4">
              <Heading level={1}>Football History Academy</Heading>

              <Text>
                Aprende la historia del fútbol con lecciones interactivas,
                progreso guardado y una experiencia pensada para mobile first.
              </Text>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                Español primero
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                Progreso guardado
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                Diseño modular
              </span>
            </div>
          </Card>

          <Card className="space-y-4">
            <Heading level={3}>Vista rápida</Heading>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <Text variant="caption">Competiciones</Text>
                <Text className="mt-1 text-3xl font-semibold text-slate-900">
                  {totalCompetitions}
                </Text>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <Text variant="caption">Lecciones</Text>
                <Text className="mt-1 text-3xl font-semibold text-slate-900">
                  {totalLessons}
                </Text>
              </div>
            </div>

            <Text variant="caption">
              Diseñado para sesiones cortas, navegación clara y progreso visible.
            </Text>
          </Card>
        </div>

        <div className="mt-10 flex items-end justify-between gap-4">
          <div>
            <Heading level={2}>Competiciones disponibles</Heading>
            <Text className="mt-2">
              Elige una competición para comenzar tu recorrido histórico.
            </Text>
          </div>

          <Text variant="caption">
            {totalCompetitions} disponibles · {totalLessons} lecciones
          </Text>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {competitions.map((competition, index) => (
            <LinkCard
              key={competition.id}
              href={`/competition/${competition.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <Heading level={2}>{competition.title}</Heading>

                  {competition.description && (
                    <Text>{competition.description}</Text>
                  )}
                </div>

                <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                  {lessonCounts[index]} lecciones
                </span>
              </div>

              <Text variant="caption" className="mt-4">
                Explorar competición
              </Text>
            </LinkCard>
          ))}
        </div>
      </Section>
    </Container>
  );
}