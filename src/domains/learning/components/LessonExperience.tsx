"use client";

import Image from "next/image";
import { ReactNode } from "react";

import { Card, Heading, Text } from "@/design-system";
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
      className="font-semibold uppercase tracking-wide text-teal-700"
    >
      {children}
    </Text>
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
      <Card className="overflow-hidden p-0 border-teal-100 shadow-sm">
        {image?.src ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <Image
              src={image.src}
              alt={image.alt ?? lesson.title}
              fill
              priority
              sizes="(min-width: 1024px) 900px, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
            {image.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="max-w-2xl rounded-2xl bg-black/35 px-4 py-3 text-white backdrop-blur-sm">
                  <Text variant="caption" className="text-white/80">
                    Imagen destacada
                  </Text>
                  <Text className="mt-1 text-white">{image.caption}</Text>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-gradient-to-br from-teal-50 via-white to-slate-50 px-6 py-10 sm:px-8">
            <SectionLabel>{lesson.title}</SectionLabel>
            <Heading level={1} className="mt-3">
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
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <Text variant="caption">Duración</Text>
              <Text className="mt-1 text-2xl font-semibold text-slate-900">
                {lesson.estimatedMinutes} min
              </Text>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <Text variant="caption">XP</Text>
              <Text className="mt-1 text-2xl font-semibold text-slate-900">
                {lesson.xpReward}
              </Text>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <Text variant="caption">Dificultad</Text>
              <Text className="mt-1 text-2xl font-semibold text-slate-900">
                {difficultyLabels[lesson.difficulty]}
              </Text>
            </div>
          </div>
        </div>
      </Card>

      <Card className="space-y-4">
        <SectionLabel>Misión</SectionLabel>
        <Heading level={2}>Empieza aquí</Heading>
        <Text className="text-lg leading-8">{mission}</Text>
      </Card>

      <Card className="space-y-4">
        <SectionLabel>Lectura breve</SectionLabel>
        <Heading level={2}>Contexto esencial</Heading>

        <article className="prose prose-lg max-w-none prose-slate">
          {content}
        </article>
      </Card>

      {fact && (
        <Card className="space-y-2 border-teal-100 bg-teal-50/60">
          <SectionLabel>{fact.title ?? "Dato curioso"}</SectionLabel>
          <Text className="text-lg leading-8">{fact.text}</Text>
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
          <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <iframe
              title={video?.title ?? "Video destacado"}
              src={video?.url}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
            <Text variant="caption">Video slot</Text>
            <Text className="mt-2">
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

      <Card className="space-y-4 border-teal-100 bg-teal-50/60">
        <SectionLabel>Completar</SectionLabel>
        <Heading level={2}>Finaliza la lección</Heading>
        <Text>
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