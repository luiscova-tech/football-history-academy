// A simple, real (not mocked) mapping from earned XP to a level + title. There's
// no formal leveling system yet, so this is an intentionally basic curve — every
// 100 XP is one level — themed with football-history-flavored tier names.
const XP_PER_LEVEL = 100;

const LEVEL_TITLES = [
  "Novato",
  "Aficionado",
  "Seguidor",
  "Conocedor",
  "Experto",
  "Historiador",
  "Leyenda",
] as const;

export interface LevelInfo {
  level: number;
  title: string;
}

export function getLevelInfo(totalXP: number): LevelInfo {
  const safeXP = Number.isFinite(totalXP) ? Math.max(0, totalXP) : 0;
  const level = Math.floor(safeXP / XP_PER_LEVEL) + 1;
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];

  return { level, title };
}
