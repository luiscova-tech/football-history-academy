import Link from "next/link";
import { ReactNode } from "react";

import { Card } from "./Card";

interface LinkCardProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function LinkCard({
  href,
  children,
  className = "",
}: LinkCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
    >
      <Card
        className={`
          transition
          duration-200
          group-hover:-translate-y-0.5
          group-hover:border-[rgba(11,61,43,0.16)]
          group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]
          ${className}
        `.trim()}
      >
        {children}
      </Card>
    </Link>
  );
}
