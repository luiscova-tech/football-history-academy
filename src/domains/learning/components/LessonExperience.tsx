"use client";

import Image from "next/image";
import { ReactNode } from "react";

import { Card, Heading, Text } from "@/design-system";
import { PlayIcon } from "@/design-system/icons";
import { Lesson } from "@/infrastructure/content/discovery";

import LessonCompletionButton from "./LessonCompletionButton";
import LessonQuiz from "./LessonQuiz";

interface LessonExperienceProps {
  competitionId: string;
  lesson: Lesson;
  content: ReactNode;
}

const difficultyLabels = {
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzado",
} as const;

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <Text
      variant="caption"
      className="font-oswald font-semibold uppercase tracking-[0.08em] text-gold"
    >
      {children}
    </Text>
  );
}

function StatTile({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[rgba(11,61,43,0.08)] bg-cream-muted p-4">
      <Text variant="caption">{label}</Text>
      <Text className="mt-1 font-oswald text-xl font-semibold text-ink">
        {value}
      </Text>
    </div>
  );
}

export default function LessonExperience({
  competitionId,
  lesson,
  content,
}: LessonExperienceProps) {
  const mission =
    lesson.mission ??
    `En esta lección descubrirás el contexto histórico de ${lesson.title}.`;

  const video = lesson.media?.video;
  const fact = lesson.media?.fact;
  const image = lesson.media?.image;
  const hasVideo = Boolean(video?.url?.trim());

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden p-0">
        {image?.src ? (
          <div className="relative aspect-video w-full overflow-hidden bg-ink">
            <Image
              src={image.src}
              alt={image.alt ?? lesson.title}
              fill
              priority
              sizes="(min-width: 1024px) 900px, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            {image.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="max-w-2xl rounded-2xl bg-black/40 px-4 py-3 backdrop-blur-sm">
                  <Text variant="caption" className="!text-cream/80">
                    Imagen destacada
                  </Text>
                  <Text className="mt-1 !text-cream">{image.caption}</Text>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-gradient-to-b from-pitch to-pitch-mid px-6 py-10 sm:px-8">
            <Text
              variant="caption"
              className="font-oswald font-semibold uppercase tracking-[0.08em] !text-gold-light"
            >
              {lesson.title}
            </Text>
            <Heading level={1} className="mt-3 !text-cream">
              {lesson.title}
            </Heading>
          </div>
        )}

        <div className="space-y-5 p-6 sm:p-8">
          <SectionLabel>Lección interactiva</SectionLabel>

          <div className="space-y-3">
            <Heading level={1}>{lesson.title}</Heading>

            {lesson.description && <Text>{lesson.description}</Text>}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <StatTile label="Duración" value={`${lesson.estimatedMinutes} min`} />
            <StatTile label="XP" value={lesson.xpReward} />
            <StatTile label="Dificultad" value={difficultyLabels[lesson.difficulty]} />
          </div>
        </div>
      </Card>

      <Card className="space-y-4">
        <SectionLabel>Misión</SectionLabel>
        <Heading level={2}>Empieza aquí</Heading>
        <Text className="text-[15px] leading-8">{mission}</Text>
      </Card>

      <Card className="space-y-4">
        <SectionLabel>Lectura breve</SectionLabel>
        <Heading level={2}>Contexto esencial</Heading>

        <article className="prose max-w-none prose-headings:font-oswald prose-headings:text-ink prose-p:text-ink prose-p:text-[15px] prose-p:leading-8">
          {content}
        </article>
      </Card>

      {fact && (
        <Card className="space-y-2 !border-[rgba(201,154,46,0.25)] !bg-[#fbf3df]">
          <Text variant="caption" className="font-oswald font-semibold text-[#8a6a1d]">
            {fact.title ?? "Dato curioso"}
          </Text>
          <Text className="text-[15px] leading-8 text-ink">{fact.text}</Text>
        </Card>
      )}

      <Card className="space-y-4">
        <SectionLabel>Video destacado</SectionLabel>
        <Heading level={2}>
          {video?.title ?? "Mira un momento clave"}
        </Heading>

        <Text>
          {video?.caption ??
            "Aquí podrás insertar un clip oficial o un video histórico."}
        </Text>

        {hasVideo ? (
          <div className="aspect-video overflow-hidden rounded-2xl border border-[rgba(11,61,43,0.08)] bg-ink">
            <iframe
              title={video?.title ?? "Video destacado"}
              src={video?.url}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[rgba(11,61,43,0.15)] bg-cream-muted p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <PlayIcon size={22} className="text-pitch" />
            </div>
            <Text variant="caption">
              Aquí añadiremos un video oficial o un clip memorable en la próxima pasada de contenido.
            </Text>
          </div>
        )}
      </Card>

      {lesson.quiz?.questions?.length ? (
        <LessonQuiz
          title={lesson.quiz.title}
          questions={lesson.quiz.questions}
        />
      ) : null}

      <Card className="space-y-4 !border-[rgba(201,154,46,0.3)] !bg-[#fbf3df]">
        <Text variant="caption" className="font-oswald font-semibold text-[#8a6a1d]">
          Completar
        </Text>
        <Heading level={2}>Finaliza la lección</Heading>
        <Text className="text-ink">
          Revisa lo aprendido y guarda tu avance para desbloquear la siguiente lección.
        </Text>

        <LessonCompletionButton
          competitionId={competitionId}
          lessonId={lesson.id}
          xpReward={lesson.xpReward}
        />
      </Card>
    </div>
  );
}
