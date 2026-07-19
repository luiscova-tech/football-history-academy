import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import * as yaml from "js-yaml";

import { localize } from "@/shared/i18n/localize";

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

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description?: string;
  order: number;
  content: string;
  previousLessonId?: string;
  nextLessonId?: string;
}

async function readYaml(filePath: string) {
  const file = await fs.readFile(filePath, "utf8");
  return yaml.load(file) as any;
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
        title: localize(data.title),
        description: localize(data.description),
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
      title: localize(data.title),
      order: data.order ?? 999,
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

  const source = await fs.readFile(lessonPath, "utf8");

  const { data, content } = matter(source);

  return {
    id: lessonId,
    slug: lessonId,
    title: localize(data.title),
    description: localize(data.description),
    order: data.order ?? 999,
    content,
    previousLessonId:
      index > 0 ? lessons[index - 1].id : undefined,
    nextLessonId:
      index < lessons.length - 1
        ? lessons[index + 1].id
        : undefined,
  };
}