import Link from "next/link";

import { Text } from "@/design-system";
import { ArticleIcon, VideoIcon } from "@/design-system/icons";

export interface LibraryItem {
  href: string;
  title: string;
  typeLabel: string;
  kind: "video" | "article";
}

interface CompetitionLibraryProps {
  items: LibraryItem[];
}

export function CompetitionLibrary({ items }: CompetitionLibraryProps) {
  if (!items.length) {
    return (
      <Text variant="caption" className="px-1 py-6">
        Todavía no hay videos o artículos publicados para esta competición.
      </Text>
    );
  }

  return (
    <div className="flex flex-col gap-3 py-2">
      {items.map((item) => (
        <Link
          key={item.href + item.title}
          href={item.href}
          className="flex items-center gap-3 rounded-2xl border border-[rgba(11,61,43,0.08)] bg-white p-3 transition hover:border-[rgba(11,61,43,0.16)]"
        >
          <div
            className={`flex h-12 w-16 shrink-0 items-center justify-center rounded-lg ${
              item.kind === "video" ? "bg-ink" : "bg-cream-muted"
            }`}
          >
            {item.kind === "video" ? (
              <VideoIcon size={16} className="text-gold-light" />
            ) : (
              <ArticleIcon size={18} className="text-pitch" />
            )}
          </div>

          <div>
            <div className="font-oswald text-[13.5px] font-semibold text-ink">
              {item.title}
            </div>
            <div className="text-[11.5px] text-faint">{item.typeLabel}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
