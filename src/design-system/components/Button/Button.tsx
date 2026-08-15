import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";

import {
  ButtonSize,
  ButtonVariant,
  buttonBaseStyles,
  buttonSizeStyles,
  buttonVariantStyles,
} from "./button.styles";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

interface ButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: never;
}

interface LinkButtonProps extends BaseProps {
  href: string;
}

type Props = ButtonProps | LinkButtonProps;

export function Button(props: Props) {
  const {
    variant = "primary",
    size = "md",
    children,
    className = "",
  } = props;

  const classes = [
    buttonBaseStyles,
    buttonVariantStyles[variant],
    buttonSizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (typeof props.href === "string") {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button {...props} className={classes}>
      {children}
    </button>
  );
}