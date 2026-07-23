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
      className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
    >
      <Card
        className={`
          transition
          duration-200
          group-hover:-translate-y-0.5
          group-hover:border-slate-300
          group-hover:shadow-md
          ${className}
        `.trim()}
      >
        {children}
      </Card>
    </Link>
  );
}