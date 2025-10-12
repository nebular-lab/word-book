import Link from "next/link";

import { Button } from "@/components/ui/button";

type PaginationControlsProps = {
  totalCount: number;
  currentPage: number;
  pageSize: number;
  baseParams?: Record<string, string>;
};

export function PaginationControls({
  totalCount,
  currentPage,
  pageSize,
  baseParams,
}: PaginationControlsProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  if (totalPages <= 1) {
    return null;
  }

  const candidates = [
    1,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    totalPages,
  ];

  const pages = Array.from(
    new Set(candidates.filter((page) => page >= 1 && page <= totalPages)),
  ).sort((a, b) => a - b);

  const items: Array<
    { type: "page"; value: number } | { type: "ellipsis"; key: string }
  > = [];

  pages.forEach((page, index) => {
    const previous = pages[index - 1];

    if (previous !== undefined && page - previous > 1) {
      items.push({
        type: "ellipsis",
        key: `ellipsis-${previous}-${page}`,
      });
    }

    items.push({ type: "page", value: page });
  });

  return (
    <div className="flex items-center justify-end gap-2">
      {items.map((item) => {
        if (item.type === "ellipsis") {
          return (
            <span
              key={item.key}
              className="text-muted-foreground select-none px-2 text-sm"
            >
              …
            </span>
          );
        }

        const page = item.value;
        const isCurrent = page === currentPage;
        const query = new URLSearchParams(baseParams ?? undefined);

        if (page > 1) {
          query.set("offset", String((page - 1) * pageSize));
        } else {
          query.delete("offset");
        }

        const hrefQuery = Object.fromEntries(query.entries());

        return (
          <Button
            key={`page-${page}`}
            asChild
            variant={isCurrent ? "default" : "outline"}
            aria-current={isCurrent ? "page" : undefined}
          >
            <Link href={{ pathname: "/", query: hrefQuery }}>{page}</Link>
          </Button>
        );
      })}
    </div>
  );
}
