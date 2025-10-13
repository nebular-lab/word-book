import { PAGE_SIZE } from "@/lib/pagination";

export type PaginationPage =
  | {
      kind: "page";
      page: number;
      label: string;
      offset: number;
      isCurrent: boolean;
    }
  | {
      kind: "ellipsis";
      key: string;
    };

export function buildPaginationPages(
  currentOffset: number | undefined,
  totalCount: number,
) {
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor((currentOffset ?? 0) / PAGE_SIZE) + 1),
  );

  const candidates = [
    1,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    totalPages,
  ].filter((page) => page >= 1 && page <= totalPages);

  const uniquePages = Array.from(new Set(candidates)).sort((a, b) => a - b);

  const pages: PaginationPage[] = [];
  let previousPage: number | undefined;

  uniquePages.forEach((page) => {
    if (previousPage !== undefined && page - previousPage > 1) {
      pages.push({
        kind: "ellipsis",
        key: `ellipsis-${previousPage}-${page}`,
      });
    }

    const offset = (page - 1) * PAGE_SIZE;

    pages.push({
      kind: "page",
      page,
      label: String(page),
      offset,
      isCurrent: page === currentPage,
    });

    previousPage = page;
  });

  return pages;
}
