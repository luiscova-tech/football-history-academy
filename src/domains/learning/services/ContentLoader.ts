import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export class ContentLoader {
  loadLesson(filePath: string) {
    const fullPath = path.resolve(filePath);
    const source = fs.readFileSync(fullPath, "utf8");

    const { data, content } = matter(source);

    return {
      metadata: data,
      content,
    };
  }
}