import { Container, Section } from "@/design-system";
import {
  getCompetitions,
  getLessons,
} from "@/infrastructure/content/discovery";
import {
  ProfileCompetition,
  ProfileDashboard,
} from "@/domains/learning/components/ProfileDashboard";

export default async function ProfilePage() {
  const competitionSummaries = await getCompetitions();

  const competitions: ProfileCompetition[] = await Promise.all(
    competitionSummaries.map(async (competition) => {
      const lessons = await getLessons(competition.id);

      return {
        id: competition.id,
        title: competition.title,
        totalLessons: lessons.length,
      };
    })
  );

  return (
    <Container className="min-h-screen">
      <Section className="pt-4">
        <ProfileDashboard userName="Diego" competitions={competitions} />
      </Section>
    </Container>
  );
}
