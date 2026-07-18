import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

export class CompetitionLoader {
  load(filePath: string) {
    const fullPath = path.resolve(filePath);
    const source = fs.readFileSync(fullPath, "utf8");

    return yaml.load(source);
  }
}