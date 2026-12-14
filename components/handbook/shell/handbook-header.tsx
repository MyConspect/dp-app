"use client";

import Link from "next/link";
import { DevPrimerLogo } from "@/components/brand/devprimer-logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { HandbookHeaderSearch } from "@/components/handbook/shell/handbook-header-search";
import { HandbookMobileMenuButton } from "@/components/handbook/shell/handbook-mobile-menu-button";
import { HandbookNavigationProgress } from "@/components/handbook/shell/handbook-navigation-progress";

const logoLinkClass =
  "inline-flex shrink-0 items-center self-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400";

export function HandbookHeader() {
  return (
    <header className="relative z-50 flex h-[var(--handbook-header-height)] shrink-0 items-center gap-1.5 border-b border-border bg-surface px-2.5 sm:gap-3 sm:px-[18px]">
      <Link href="/" aria-label="DevPrimer home" className={logoLinkClass}>
        <DevPrimerLogo markClassName="size-[18px] md:size-5" />
      </Link>
      <div className="ml-1.5 flex min-w-0 flex-[1_1_0] items-center sm:ml-0 sm:px-1 md:px-3">
        <HandbookHeaderSearch />
      </div>
      <div className="flex shrink-0 items-center gap-2 self-center">
        <div className="hidden md:contents">
          <ThemeToggle />
        </div>
        <HandbookMobileMenuButton />
      </div>
      <HandbookNavigationProgress />
    </header>
  );
}
