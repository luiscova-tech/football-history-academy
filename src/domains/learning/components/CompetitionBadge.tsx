import { cloneElement, isValidElement } from "react";

import { getCompetitionBadge } from "@/domains/learning/config/competitionBadges";

interface CompetitionBadgeProps {
  competitionId: string;
  size?: number;
  iconSize?: number;
}

export function CompetitionBadge({
  competitionId,
  size = 46,
  iconSize,
}: CompetitionBadgeProps) {
  const badge = getCompetitionBadge(competitionId);
  const resolvedIconSize = iconSize ?? Math.round(size * 0.5);

  const icon = isValidElement<{ size?: number }>(badge.icon)
    ? cloneElement(badge.icon, { size: resolvedIconSize })
    : badge.icon;

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background: badge.background,
        color: badge.iconColor,
      }}
    >
      {icon}
    </div>
  );
}
