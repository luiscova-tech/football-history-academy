import { ReactNode } from "react";

import { CompassIcon, StarBadgeIcon, TrophyIcon } from "@/design-system/icons";

export interface CompetitionBadgeConfig {
  background: string;
  iconColor: string;
  icon: ReactNode;
}

const badges: Record<string, CompetitionBadgeConfig> = {
  "world-cup": {
    background: "#C99A2E",
    iconColor: "#0B3D2B",
    icon: <TrophyIcon />,
  },
  "champions-league": {
    background: "#16231B",
    iconColor: "#F0C75E",
    icon: <StarBadgeIcon />,
  },
  "copa-libertadores": {
    background: "#146C43",
    iconColor: "#F7F2E7",
    icon: <CompassIcon />,
  },
};

const fallbackBadge: CompetitionBadgeConfig = {
  background: "#EFE8D8",
  iconColor: "#0B3D2B",
  icon: <TrophyIcon />,
};

export function getCompetitionBadge(competitionId: string): CompetitionBadgeConfig {
  return badges[competitionId] ?? fallbackBadge;
}
