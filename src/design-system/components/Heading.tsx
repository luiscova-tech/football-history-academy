import { ReactNode } from "react";

type HeadingLevel = 1 | 2 | 3 | 4;

interface HeadingProps {
  level?: HeadingLevel;
  children: ReactNode;
  className?: string;
}

const levelStyles: Record<HeadingLevel, string> = {
  1: "font-oswald text-[30px] font-bold tracking-tight text-ink sm:text-[34px]",
  2: "font-oswald text-[21px] font-semibold tracking-tight text-ink sm:text-[24px]",
  3: "font-oswald text-[19px] font-semibold tracking-tight text-ink",
  4: "font-oswald text-[15px] font-semibold tracking-tight text-ink",
};

const HeadingTag: Record<HeadingLevel, "h1" | "h2" | "h3" | "h4"> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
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
