"use client";

import Link from "next/link";
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { useHandbookNav } from "@/components/handbook/context/handbook-nav-context";
import { mainBreadcrumbChain } from "@/lib/nav/sidebar-index";

export function HandbookBreadcrumbs() {
  const { nodes } = useHandbookNav();
  const pathname = usePathname();
  const chain = useMemo(
    () => mainBreadcrumbChain(nodes, pathname),
    [nodes, pathname],
  );

  if (pathname === "/" || chain.length === 0) return null;

  return (
    <div
      className={[
        "pointer-events-none relative z-0 flex h-[var(--handbook-breadcrumb-bar-height)] min-w-0 shrink-0 items-center border-b border-border py-1",
        "px-3 md:px-[18px]",
      ].join(" ")}
    >
      <div className="pointer-events-auto min-w-0">
        <nav
          aria-label="Breadcrumb"
          className="handbook-breadcrumbs min-w-0 w-full overflow-x-auto overscroll-x-contain"
        >
          <ol className="flex w-max max-w-none flex-nowrap items-center gap-x-1 whitespace-nowrap text-xs font-medium leading-none md:gap-x-1.5 md:text-sm">
            {chain.map((row, index) => {
              const isLast = index === chain.length - 1;
              return (
                <li
                  key={row.id}
                  className="inline-flex shrink-0 items-center gap-x-1.5 whitespace-nowrap"
                >
                  {index > 0 ? (
                    <span aria-hidden className="text-muted-foreground">
                      /
                    </span>
                  ) : null}
                  {isLast ? (
                    <span className="text-foreground" aria-current="page">
                      {row.label}
                    </span>
                  ) : (
                    <Link
                      href={row.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {row.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}
