import { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`
        rounded-[20px]
        border
        border-[rgba(11,61,43,0.08)]
        bg-white
        p-6
        ${className}
      `.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
