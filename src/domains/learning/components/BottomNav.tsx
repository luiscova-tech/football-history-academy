import Link from "next/link";
import { ReactNode } from "react";

import { BoltIcon, ExploreIcon, HomeIcon, UserIcon } from "@/design-system/icons";

export type BottomNavTab = "inicio" | "explorar" | "practica" | "perfil";

interface NavItem {
  key: BottomNavTab;
  label: string;
  href?: string;
  icon: ReactNode;
}

const ACTIVE_COLOR = "#0B3D2B";
const INACTIVE_COLOR = "#a9b0a5";

const NAV_ITEMS: NavItem[] = [
  { key: "inicio", label: "Inicio", href: "/", icon: <HomeIcon /> },
  { key: "explorar", label: "Explorar", icon: <ExploreIcon /> },
  { key: "practica", label: "Práctica", icon: <BoltIcon /> },
  { key: "perfil", label: "Perfil", href: "/profile", icon: <UserIcon /> },
];

interface BottomNavProps {
  active: BottomNavTab;
}

export function BottomNav({ active }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[rgba(11,61,43,0.08)] bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-around px-2.5 py-3 pb-7">
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === active;
          const color = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;

          const content = (
            <div className="flex flex-col items-center gap-1">
              <span style={{ color }}>{item.icon}</span>
              <span
                className="text-[10.5px]"
                style={{ color, fontWeight: isActive ? 600 : 500 }}
              >
                {item.label}
              </span>
            </div>
          );

          if (item.href) {
            return (
              <Link key={item.key} href={item.href}>
                {content}
              </Link>
            );
          }

          // Explorar/Práctica don't have a destination yet — render as inert,
          // same muted styling as any other non-active tab.
          return <div key={item.key}>{content}</div>;
        })}
      </div>
    </nav>
  );
}
