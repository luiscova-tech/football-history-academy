import { Card } from "../Card";
import { Heading } from "../Heading";
import { ProgressBar } from "../ProgressBar";
import { Text } from "../Text";

interface ProgressCardProps {
  completedLessons: number;
  totalLessons: number;
  totalXP: number;
  title?: string;
}

export function ProgressCard({
  completedLessons,
  totalLessons,
  totalXP,
  title = "Tu progreso",
}: ProgressCardProps) {
  const percentage =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons / totalLessons) * 100);

  return (
    <Card className="h-fit space-y-4 self-start">
      <div className="space-y-1">
        <Heading level={3}>{title}</Heading>
        <Text variant="caption">
          Resumen del avance de aprendizaje
        </Text>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <Text variant="caption">Lecciones</Text>
          <Text className="mt-1 font-oswald font-semibold text-ink">
            {completedLessons} / {totalLessons}
          </Text>
        </div>

        <div>
          <Text variant="caption">Completado</Text>
          <Text className="mt-1 font-oswald font-semibold text-ink">{percentage}%</Text>
        </div>

        <div>
          <Text variant="caption">XP</Text>
          <Text className="mt-1 font-oswald font-semibold text-ink">{totalXP}</Text>
        </div>
      </div>

      <ProgressBar value={percentage} label="Progreso general" />
    </Card>
  );
}
