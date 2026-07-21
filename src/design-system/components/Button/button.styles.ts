export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export const buttonVariantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-teal-700 text-white border-transparent hover:bg-teal-800",

  secondary:
    "bg-white text-slate-900 border-slate-300 hover:bg-slate-100",

  ghost:
    "bg-transparent text-slate-900 border-transparent hover:bg-slate-100",
};

export const buttonSizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-base",
};

export const buttonBaseStyles = [
  "inline-flex",
  "items-center",
  "justify-center",
  "rounded-lg",
  "border",
  "font-semibold",
  "transition-colors",
  "duration-200",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-teal-600",
  "focus-visible:ring-offset-2",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
].join(" ");