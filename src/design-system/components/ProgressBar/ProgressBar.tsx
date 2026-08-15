import { colors } from "../../tokens/colors";
import { Text } from "../Text";

interface ProgressBarProps {
  value: number;
  label?: string;
  trackColor?: string;
  fillColor?: string;
}

export function ProgressBar({
  value,
  label,
  trackColor = colors.surfaceMuted,
  fillColor = colors.gold,
}: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className="space-y-2">
      {label && <Text variant="caption">{label}</Text>}

      <div
        className="h-[7px] w-full overflow-hidden rounded-full"
        style={{ backgroundColor: trackColor }}
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${safeValue}%`,
            backgroundColor: fillColor,
          }}
        />
      </div>
    </div>
  );
}
