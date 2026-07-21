import {
  Container,
  Heading,
  LinkCard,
  Section,
  Text,
} from "@/design-system";
import { getCompetitions } from "@/infrastructure/content/discovery";

export default async function HomePage() {
  const competitions = await getCompetitions();

  return (
    <Container className="py-8">
      <Section className="pt-8">
        <header className="mb-10">
          <Heading level={1}>Football History Academy</Heading>

          <Text className="mt-4">
            Aprende la historia del fútbol con lecciones interactivas,
            contenido modular y una experiencia pensada para mobile first.
          </Text>
        </header>

        <div className="space-y-4">
          {competitions.map((competition) => (
            <LinkCard
              key={competition.id}
              href={`/competition/${competition.id}`}
            >
              <Heading level={2}>
                {competition.title}
              </Heading>

              {competition.description && (
                <Text className="mt-2">
                  {competition.description}
                </Text>
              )}
            </LinkCard>
          ))}
        </div>
      </Section>
    </Container>
  );
}