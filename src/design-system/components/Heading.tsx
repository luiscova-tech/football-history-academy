import { ReactNode } from "react";

type HeadingLevel = 1 | 2 | 3;

interface HeadingProps {
  level?: HeadingLevel;
  children: ReactNode;
  className?: string;
}

const levelStyles: Record<HeadingLevel, string> = {
  1: "text-4xl font-bold tracking-tight",
  2: "text-3xl font-semibold tracking-tight",
  3: "text-2xl font-semibold tracking-tight",
};

const HeadingTag: Record<HeadingLevel, "h1" | "h2" | "h3"> = {
  1: "h1",
  2: "h2",
  3: "h3",
};

export function Heading({
  level = 1,
  children,
  className = "",
}: HeadingProps) {
  const Tag = HeadingTag[level];

  return (
    <Tag className={`${levelStyles[level]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}