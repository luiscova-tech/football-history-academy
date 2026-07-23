import { colors } from "../../tokens/colors";
import { Text } from "../Text";

interface ProgressBarProps {
  value: number;
  label?: string;
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className="space-y-2">
      {label && <Text variant="caption">{label}</Text>}

      <div
        className="h-3 w-full overflow-hidden rounded-full"
        style={{ backgroundColor: colors.border }}
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${safeValue}%`,
            backgroundColor: colors.success,
          }}
        />
      </div>
    </div>
  );
}