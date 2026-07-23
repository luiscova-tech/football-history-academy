import Image from "next/image";

import { Card, Heading, Text } from "@/design-system";

export interface CompetitionHeroStat {
  label: string;
  value: string;
}

interface CompetitionHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  stats?: CompetitionHeroStat[];
  fact?: string;
}

export function CompetitionHero({
  eyebrow = "Competición",
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  stats = [],
  fact,
}: CompetitionHeroProps) {
  return (
    <Card className="overflow-hidden p-0">
      {imageSrc && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
        </div>
      )}

      <div className="space-y-6 p-6 sm:p-8 lg:p-10">
        <span className="inline-flex w-fit items-center rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
          {eyebrow}
        </span>

        <div className="space-y-4">
          <Heading level={1}>{title}</Heading>

          {subtitle && <Text>{subtitle}</Text>}

          {description && <Text>{description}</Text>}
        </div>

        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
            🏆 Desde 1930
          </span>

          <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
            🌍 23 ediciones
          </span>

          <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
            ⚽ 48 selecciones (2026)
          </span>
        </div>

        {stats.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <Text variant="caption">{stat.label}</Text>

                <Text className="mt-1 text-2xl font-semibold text-slate-900">
                  {stat.value}
                </Text>
              </div>
            ))}
          </div>
        )}

        {fact && (
          <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-4">
            <Text variant="caption">¿Sabías que...?</Text>

            <Text className="mt-1">{fact}</Text>
          </div>
        )}
      </div>
    </Card>
  );
}