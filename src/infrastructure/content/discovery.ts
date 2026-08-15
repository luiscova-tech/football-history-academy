import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import * as yaml from "js-yaml";

import { localize, LocalizedText } from "@/shared/i18n/localize";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export interface CompetitionSummary {
  id: string;
  title: string;
  description?: string;
}

export interface LessonSummary {
  id: string;
  slug: string;
  title: string;
  order: number;
}

export interface LessonMediaFact {
  title?: string;
  text: string;
}

export interface LessonMediaImage {
  src: string;
  alt?: string;
  caption?: string;
}

export interface LessonMediaVideo {
  title?: string;
  url?: string;
  caption?: string;
}

export interface LessonMedia {
  image?: LessonMediaImage;
  fact?: LessonMediaFact;
  video?: LessonMediaVideo;
}

export interface LessonQuizQuestion {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
}

export interface LessonQuiz {
  title: string;
  questions: LessonQuizQuestion[];
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description?: string;
  mission?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  xpReward: number;
  sources: string[];
  order: number;
  content: string;
  media?: LessonMedia;
  quiz?: LessonQuiz;
  previousLessonId?: string;
  nextLessonId?: string;
}

export interface CompetitionOverviewStat {
  label: string;
  value: string;
}

export interface CompetitionOverviewTimelineEvent {
  year: string;
  title: string;
}

export interface CompetitionOverviewLearningPath {
  title: string;
  items: string[];
}

export interface CompetitionOverviewStudyTopic {
  label: string;
  description?: string;
}

export interface CompetitionOverviewStudyTopics {
  title: string;
  items: CompetitionOverviewStudyTopic[];
}

export interface CompetitionOverview {
  hero: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    description?: string;
    imageSrc?: string;
    imageAlt?: string;
    fact?: string;
  };
  overview?: {
    title: string;
    description?: string;
  };
  stats: CompetitionOverviewStat[];
  studyTopics?: CompetitionOverviewStudyTopics;
  timeline: {
    title: string;
    subtitle?: string;
    events: CompetitionOverviewTimelineEvent[];
  };
  learningPath?: CompetitionOverviewLearningPath;
}

async function readYaml(filePath: string) {
  const file = await fs.readFile(filePath, "utf8");
  return yaml.load(file) as any;
}

async function readOptionalYaml(filePath: string) {
  try {
    const data = await readYaml(filePath);
    return data ?? null;
  } catch {
    return null;
  }
}

function readText(value: unknown, fallback = ""): string {
  const localized = localize(value as LocalizedText);

  if (typeof localized === "string") {
    return localized;
  }

  if (typeof localized === "number") {
    return String(localized);
  }

  return fallback;
}

function readNumber(value: unknown, fallback = 0): number {
  const numberValue = typeof value === "number" ? value : Number(value);
  return Number.isFinite(numberValue) ? numberValue : fallback;
}

function readDifficulty(value: unknown): Lesson["difficulty"] {
  const difficulty = readText(value, "beginner");

  if (
    difficulty === "beginner" ||
    difficulty === "intermediate" ||
    difficulty === "advanced"
  ) {
    return difficulty;
  }

  return "beginner";
}

function parseLessonMedia(data: any): LessonMedia | undefined {
  if (!data) {
    return undefined;
  }

  const imageSrc = readText(data?.image?.src);
  const factText = readText(data?.fact?.text);
  const videoUrl = readText(data?.video?.url);

  const image =
    imageSrc.length > 0
      ? {
          src: imageSrc,
          alt: readText(data?.image?.alt),
          caption: readText(data?.image?.caption),
        }
      : undefined;

  const fact =
    factText.length > 0
      ? {
          title: readText(data?.fact?.title, "¿Sabías que?"),
          text: factText,
        }
      : undefined;

  const video =
    readText(data?.video?.title).length > 0 ||
    videoUrl.length > 0 ||
    readText(data?.video?.caption).length > 0
      ? {
          title: readText(data?.video?.title, "Video destacado"),
          url: videoUrl || undefined,
          caption: readText(data?.video?.caption),
        }
      : undefined;

  if (!image && !fact && !video) {
    return undefined;
  }

  return { image, fact, video };
}

function parseLessonQuiz(data: any): LessonQuiz | undefined {
  if (!data) {
    return undefined;
  }

  const questions = Array.isArray(data.questions)
    ? data.questions
        .map((item: any) => {
          const options = Array.isArray(item?.options)
            ? item.options.map((option: unknown) => readText(option)).filter(Boolean)
            : [];

          const answerIndex = readNumber(item?.answerIndex, 0);

          return {
            prompt: readText(item?.prompt),
            options,
            answerIndex:
              options.length > 0
                ? Math.max(0, Math.min(answerIndex, options.length - 1))
                : 0,
            explanation: readText(item?.explanation),
          } satisfies LessonQuizQuestion;
        })
        .filter(
          (item: LessonQuizQuestion) =>
            item.prompt.length > 0 && item.options.length > 0
        )
    : [];

  if (!questions.length) {
    return undefined;
  }

  return {
    title: readText(data.title, "Desafío"),
    questions,
  };
}

export async function getCompetitions(): Promise<CompetitionSummary[]> {
  const entries = await fs.readdir(CONTENT_ROOT, {
    withFileTypes: true,
  });

  const competitions: CompetitionSummary[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const competitionFile = path.join(
      CONTENT_ROOT,
      entry.name,
      "competition.yaml"
    );

    try {
      const data = await readYaml(competitionFile);

      competitions.push({
        id: entry.name,
        title: readText(data.title),
        description: readText(data.description),
      });
    } catch {
      // Ignore folders that are not competitions.
    }
  }

  competitions.sort((a, b) => a.title.localeCompare(b.title));

  return competitions;
}

export async function getLessons(
  competitionId: string
): Promise<LessonSummary[]> {
  const lessonsDir = path.join(
    CONTENT_ROOT,
    competitionId,
    "lessons"
  );

  const entries = await fs.readdir(lessonsDir, {
    withFileTypes: true,
  });

  const lessons: LessonSummary[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const lessonPath = path.join(
      lessonsDir,
      entry.name,
      "lesson.mdx"
    );

    const source = await fs.readFile(lessonPath, "utf8");
    const { data } = matter(source);

    lessons.push({
      id: entry.name,
      slug: entry.name,
      title: readText(data.title),
      order: readNumber(data.order, 999),
    });
  }

  lessons.sort((a, b) => a.order - b.order);

  return lessons;
}

export async function getLesson(
  competitionId: string,
  lessonId: string
): Promise<Lesson> {
  const lessons = await getLessons(competitionId);

  const index = lessons.findIndex(
    (lesson) => lesson.id === lessonId
  );

  if (index === -1) {
    throw new Error(`Lesson "${lessonId}" not found.`);
  }

  const lessonPath = path.join(
    CONTENT_ROOT,
    competitionId,
    "lessons",
    lessonId,
    "lesson.mdx"
  );

  const mediaPath = path.join(
    CONTENT_ROOT,
    competitionId,
    "lessons",
    lessonId,
    "media.yaml"
  );

  const quizPath = path.join(
    CONTENT_ROOT,
    competitionId,
    "lessons",
    lessonId,
    "quiz.yaml"
  );

  const source = await fs.readFile(lessonPath, "utf8");
  const mediaData = await readOptionalYaml(mediaPath);
  const quizData = await readOptionalYaml(quizPath);

  const { data, content } = matter(source);

  return {
    id: lessonId,
    slug: lessonId,
    title: readText(data.title),
    description: readText(data.description),
    mission: readText(data.mission) || undefined,
    difficulty: readDifficulty(data.difficulty),
    estimatedMinutes: readNumber(data.estimatedMinutes, 0),
    xpReward: readNumber(data.xpReward, 0),
    sources: Array.isArray(data.sources)
      ? data.sources.map((source: unknown) => readText(source)).filter(Boolean)
      : [],
    order: readNumber(data.order, 999),
    content,
    media: parseLessonMedia(mediaData),
    quiz: parseLessonQuiz(quizData),
    previousLessonId:
      index > 0 ? lessons[index - 1].id : undefined,
    nextLessonId:
      index < lessons.length - 1
        ? lessons[index + 1].id
        : undefined,
  };
}

export async function getCompetitionOverview(
  competitionId: string
): Promise<CompetitionOverview | null> {
  const overviewPath = path.join(
    CONTENT_ROOT,
    competitionId,
    "overview",
    "overview.yaml"
  );

  try {
    const data = await readYaml(overviewPath);

    const hero = (data?.hero ?? {}) as Record<string, unknown>;
    const overview = (data?.overview ?? {}) as Record<string, unknown>;
    const stats = Array.isArray(data?.stats) ? data.stats : [];
    const studyTopics = (data?.studyTopics ?? {}) as Record<
      string,
      unknown
    >;
    const timeline = (data?.timeline ?? {}) as Record<string, unknown>;
    const events = Array.isArray(timeline.events) ? timeline.events : [];
    const learningPath = (data?.learningPath ?? {}) as Record<string, unknown>;
    const learningItems = Array.isArray(learningPath.items)
      ? learningPath.items
      : [];
    const studyItems = Array.isArray(studyTopics.items)
      ? studyTopics.items
      : [];

    return {
      hero: {
        eyebrow: readText(hero.eyebrow, "Competición"),
        title: readText(hero.title),
        subtitle: readText(hero.subtitle),
        description: readText(hero.description),
        imageSrc: readText(hero.image) || undefined,
        imageAlt: readText(hero.imageAlt, readText(hero.title)),
        fact: readText(hero.fact),
      },
      overview: {
        title: readText(overview.title),
        description: readText(overview.description),
      },
      stats: stats
        .map((item: any) => ({
          label: readText(item?.label),
          value: readText(item?.value),
        }))
        .filter((item: CompetitionOverviewStat) => item.label && item.value),
      studyTopics: {
        title: readText(studyTopics.title),
        items: studyItems
          .map((item: any) => ({
            label: readText(item?.label),
            description: readText(item?.description),
          }))
          .filter((item: CompetitionOverviewStudyTopic) => item.label),
      },
      timeline: {
        title: readText(timeline.title),
        subtitle: readText(timeline.subtitle),
        events: events
          .map((item: any) => ({
            year: readText(item?.year),
            title: readText(item?.title),
          }))
          .filter(
            (item: CompetitionOverviewTimelineEvent) =>
              item.year && item.title
          ),
      },
      learningPath: {
        title: readText(learningPath.title),
        items: learningItems
          .map((item: unknown) => readText(item))
          .filter(Boolean),
      },
    };
  } catch {
    return null;
  }
}