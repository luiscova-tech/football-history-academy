import Image from "next/image";
import Link from "next/link";

import { Heading, Text } from "@/design-system";
import { ChevronLeftIcon } from "@/design-system/icons";

import { CompetitionBadge } from "../CompetitionBadge";

export interface CompetitionHeroStat {
  label: string;
  value: string;
}

interface CompetitionHeroProps {
  competitionId: string;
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
  competitionId,
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  stats = [],
  fact,
}: CompetitionHeroProps) {
  return (
    <div className="overflow-hidden rounded-[20px]">
      <div className="relative bg-gradient-to-b from-pitch to-pitch-mid px-6 py-8 sm:px-10 sm:py-10">
        {imageSrc && (
          <>
            <Image
              src={imageSrc}
              alt={imageAlt ?? title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-pitch/70 to-pitch-mid/90" />
          </>
        )}

        <div className="relative space-y-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] text-cream/75 hover:text-cream"
          >
            <ChevronLeftIcon size={16} />
            Competiciones
          </Link>

          <div className="flex items-center gap-4">
            <CompetitionBadge competitionId={competitionId} size={56} />

            <div>
              <Heading level={1} className="!text-cream">
                {title}
              </Heading>
              {subtitle && (
                <Text className="mt-1 !text-[12.5px] text-cream/70">{subtitle}</Text>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5 bg-cream px-6 py-6 sm:px-10 sm:py-8">
        {description && <Text className="max-w-prose text-muted">{description}</Text>}

        {stats.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {stats.map((stat) => (
              <span
                key={stat.label}
                className="rounded-full border border-[rgba(11,61,43,0.1)] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-muted"
              >
                {stat.label}: {stat.value}
              </span>
            ))}
          </div>
        )}

        {fact && (
          <div className="rounded-2xl border border-[rgba(201,154,46,0.25)] bg-[#fbf3df] p-4">
            <Text variant="caption" className="font-semibold text-[#8a6a1d]">
              ¿Sabías que...?
            </Text>
            <Text className="mt-1 text-ink">{fact}</Text>
          </div>
        )}
      </div>
    </div>
  );
}
