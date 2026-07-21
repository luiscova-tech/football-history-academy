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
      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded-xl"
    >
      <Card className={`transition hover:bg-gray-50 ${className}`.trim()}>
        {children}
      </Card>
    </Link>
  );
}