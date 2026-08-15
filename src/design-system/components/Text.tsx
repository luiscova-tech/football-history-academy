import { ReactNode } from "react";

type TextVariant = "body" | "caption";

interface TextProps {
  variant?: TextVariant;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<TextVariant, string> = {
  body: "text-[14.5px] leading-7 text-ink",
  caption: "text-[13px] leading-6 text-faint",
};

export function Text({
  variant = "body",
  children,
  className = "",
}: TextProps) {
  return (
    <p className={`${variantStyles[variant]} ${className}`.trim()}>
      {children}
    </p>
  );
}
