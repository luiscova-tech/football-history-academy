import { ReactNode } from "react";

type TextVariant = "body" | "caption";

interface TextProps {
  variant?: TextVariant;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<TextVariant, string> = {
  body: "text-base leading-7 text-slate-700",
  caption: "text-sm leading-6 text-slate-500",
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