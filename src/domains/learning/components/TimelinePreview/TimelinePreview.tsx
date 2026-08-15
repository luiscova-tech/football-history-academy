import { Card, Heading, Text } from "@/design-system";

interface TimelineEvent {
  year: string;
  title: string;
}

interface TimelinePreviewProps {
  title: string;
  subtitle?: string;
  events: TimelineEvent[];
}

export function TimelinePreview({
  title,
  subtitle,
  events,
}: TimelinePreviewProps) {
  return (
    <Card className="space-y-6">
      <div>
        <Heading level={2}>{title}</Heading>

        <Text className="mt-2">
          {subtitle}
        </Text>
      </div>

      <div className="space-y-5">
        {events.map((event, index) => (
          <div
            key={event.year}
            className="flex gap-4"
          >
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-gold" />

              {index < events.length - 1 && (
                <div className="mt-2 h-full w-px bg-[rgba(11,61,43,0.15)]" />
              )}
            </div>

            <div className="pb-6">
              <Text
                variant="caption"
                className="font-semibold uppercase tracking-wide text-faint"
              >
                {event.year}
              </Text>

              <Heading level={3} className="mt-1">
                {event.title}
              </Heading>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
