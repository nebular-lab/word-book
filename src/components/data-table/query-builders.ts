import { PAGE_SIZE } from "@/lib/pagination";
import "server-only";
import type { ParsedQueryParams } from "./query-param";

export type PaginationPage =
  | {
      kind: "page";
      page: number;
      label: string;
      offset: number;
      isCurrent: boolean;
      params: Record<string, string>;
    }
  | {
      kind: "ellipsis";
      key: string;
    };

export function buildPaginationPages(
  parsedQueryParams: ParsedQueryParams,
  totalCount: number,
) {
  const { offset: currentOffset, q, orders } = parsedQueryParams;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor((currentOffset ?? 0) / PAGE_SIZE) + 1),
  );

  const candidates = [
    1,
    currentPage - 2,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    currentPage + 2,
    totalPages,
  ].filter((page) => page >= 1 && page <= totalPages);

  const uniquePages = Array.from(new Set(candidates)).sort((a, b) => a - b);

  const pages: PaginationPage[] = [];
  let previousPage: number | undefined;
  const preservedParams: Record<string, string> = {};

  if (q) {
    preservedParams.q = q;
  }

  if (orders) {
    preservedParams.orders = orders;
  }

  uniquePages.forEach((page) => {
    if (previousPage !== undefined && page - previousPage > 1) {
      pages.push({
        kind: "ellipsis",
        key: `ellipsis-${previousPage}-${page}`,
      });
    }

    const offset = (page - 1) * PAGE_SIZE;

    const params = { ...preservedParams };
    if (offset > 0) {
      params.offset = String(offset);
    }

    pages.push({
      kind: "page",
      page,
      label: String(page),
      offset,
      isCurrent: page === currentPage,
      params,
    });

    previousPage = page;
  });

  return pages;
}
