"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Home, Layers, Trophy, User } from "lucide-react";
import { copy as shellCopy } from "@/content/i18n/sections/shell";
import { useLocale } from "@/lib/useLocale";

export function MobileNav() {
  const pathname = usePathname();
  const t = shellCopy[useLocale()];

  const links = [
    { label: t.tabs.home, href: "/", Icon: Home },
    { label: t.tabs.careers, href: "/paths", Icon: Compass },
    { label: t.tabs.practice, href: "/modes", Icon: Layers },
    { label: t.tabs.leaderboard, href: "/leaderboard", Icon: Trophy },
    { label: t.tabs.profile, href: "/profile", Icon: User },
  ];

  return (
    <nav
      aria-label={t.mobileNavigation}
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-low/95 backdrop-blur-md border-t border-hairline flex items-center justify-around z-50 px-2"
    >
      {links.map(({ label, href, Icon }) => {
        const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-col items-center justify-center flex-1 py-1 min-h-[44px] min-w-[44px] rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
              isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
            <span className="text-[10px] mt-0.5">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
