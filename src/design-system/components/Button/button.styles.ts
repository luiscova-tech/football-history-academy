export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export const buttonVariantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-pitch border-transparent hover:bg-[#dcae42] shadow-[0_8px_20px_rgba(0,0,0,0.15)]",

  secondary:
    "bg-white text-ink border-[rgba(11,61,43,0.12)] hover:bg-cream-muted",

  ghost:
    "bg-transparent text-ink border-transparent hover:bg-cream-muted",
};

export const buttonSizeStyles: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm rounded-xl",
  md: "px-4 py-3 text-[15px] rounded-2xl",
  lg: "px-5 py-4 text-base rounded-2xl",
};

export const buttonBaseStyles = [
  "inline-flex",
  "items-center",
  "justify-center",
  "border",
  "font-oswald",
  "font-semibold",
  "tracking-[0.01em]",
  "transition-colors",
  "duration-200",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-gold",
  "focus-visible:ring-offset-2",
  "focus-visible:ring-offset-cream",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
].join(" ");
