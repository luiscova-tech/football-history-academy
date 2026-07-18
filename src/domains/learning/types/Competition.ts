import { Lesson } from "./Lesson";

export interface Competition {
  id: string;
  slug: string;
  title: string;
  description: string;
  defaultLanguage: string;
  supportedLanguages: string[];
  lessons: Lesson[];
}