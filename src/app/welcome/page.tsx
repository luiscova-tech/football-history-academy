import { Button, Container, Heading, Section, Text } from "@/design-system";
import { TrophyIcon } from "@/design-system/icons";

export default function WelcomePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gradient-to-b from-pitch to-pitch-mid">
      <svg
        className="pointer-events-none absolute -right-16 -top-10 opacity-10"
        width="320"
        height="320"
        viewBox="0 0 320 320"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="159" stroke="#F7F2E7" strokeWidth="1.5" fill="none" />
        <circle cx="160" cy="160" r="110" stroke="#F7F2E7" strokeWidth="1.5" fill="none" />
      </svg>

      <Container className="relative z-10 flex flex-1 flex-col">
        <Section className="flex flex-1 flex-col items-center justify-center py-4 text-center">
          <div className="mb-7 flex h-[88px] w-[88px] items-center justify-center rounded-full bg-gold shadow-hero">
            <TrophyIcon size={46} className="text-pitch" />
          </div>

          <Heading level={1} className="!text-cream leading-[1.1]">
            Historia del
            <br />
            Fútbol
          </Heading>

          <Text className="mt-3.5 max-w-[280px] !text-cream/70">
            Aprende la historia del Mundial, la Champions League y la Libertadores
            con lecciones, videos y juegos.
          </Text>
        </Section>

        <div className="w-full pb-10">
          <Button href="/" variant="primary" size="lg" className="w-full">
            Comenzar
          </Button>

          <Text variant="caption" className="mt-4 text-center !text-cream/60">
            Español ·{" "}
            <button
              type="button"
              className="text-gold-light underline underline-offset-2"
            >
              cambiar idioma
            </button>
          </Text>
        </div>
      </Container>
    </div>
  );
}
