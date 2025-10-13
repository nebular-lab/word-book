"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { PaginationPage } from "./query-builders";

type PaginationControllerProps = {
  pages: PaginationPage[];
};

export function PaginationController({ pages }: PaginationControllerProps) {
  if (pages.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      {pages.map((entry) => {
        if (entry.kind === "ellipsis") {
          return (
            <span
              key={entry.key}
              className="select-none px-2 text-sm text-muted-foreground"
            >
              …
            </span>
          );
        }

        return (
          <Button
            key={`page-${entry.page}`}
            asChild
            variant={entry.isCurrent ? "default" : "outline"}
            aria-current={entry.isCurrent ? "page" : undefined}
          >
            <Link
              href={(() => {
                const search = entry.params.toString();
                return search ? `/?${search}` : "/";
              })()}
              prefetch={false}
            >
              {entry.label}
            </Link>
          </Button>
        );
      })}
    </div>
  );
}
