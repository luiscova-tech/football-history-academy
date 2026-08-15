import { Container, Section } from "@/design-system";
import {
  getCompetitions,
  getLessons,
} from "@/infrastructure/content/discovery";
import {
  DashboardCompetition,
  HomeDashboard,
} from "@/domains/learning/components/HomeDashboard";

export default async function HomePage() {
  const competitionSummaries = await getCompetitions();

  const competitions: DashboardCompetition[] = await Promise.all(
    competitionSummaries.map(async (competition) => {
      const lessons = await getLessons(competition.id);

      return {
        id: competition.id,
        title: competition.title,
        lessons: lessons.map((lesson, index) => ({
          id: lesson.id,
          slug: lesson.slug,
          title: lesson.title,
          order: index + 1,
        })),
      };
    })
  );

  return (
    <Container className="py-8">
      <Section className="pt-4">
        <HomeDashboard userName="Diego" competitions={competitions} />
      </Section>
    </Container>
  );
}
