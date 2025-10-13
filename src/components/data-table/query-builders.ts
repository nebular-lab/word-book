import { PAGE_SIZE } from "@/lib/pagination";

import type { ParsedQueryParams } from "./query-param";

/**
 * 現在のクエリ状態と入力文字列から検索用の `URLSearchParams` を生成する。
 * 文字列が空の場合は `q` を削除し、並び替え条件は保持する。
 */
export function buildSearchParams(
  current: ParsedQueryParams,
  nextQuery: string,
) {
  const params = new URLSearchParams();
  const trimmed = nextQuery.trim();

  if (trimmed) {
    params.set("q", trimmed);
  }

  if (current.orders) {
    params.set("orders", current.orders);
  }
  
  if (current.offset && current.offset > 0) {
    params.set("offset", String(current.offset));
  }

  return params;
}

/**
 * 現在のクエリ状態を元に、指定したフィールドと向きで並び替えるための `URLSearchParams` を生成する。
 * 検索クエリやページ位置は可能な限り引き継ぐ。
 */
export function buildSortParams(
  current: ParsedQueryParams,
  field: string,
  direction: "asc" | "desc",
) {
  const params = new URLSearchParams();

  const sortValue = direction === "asc" ? field : `-${field}`;
  params.set("orders", sortValue);

  if (current.q) {
    params.set("q", current.q);
  }
  if (current.offset && current.offset > 0) {
    params.set("offset", String(current.offset));
  }

  return params;
}

export type PaginationPage =
  | {
      kind: "page";
      page: number;
      label: string;
      params: string;
      isCurrent: boolean;
    }
  | {
      kind: "ellipsis";
      key: string;
    };

/**
 * 総件数と現在のクエリ状態から、ページ遷移に必要な情報を生成する。
 * 省略記号が必要な場合は `kind: "ellipsis"` を返し、各ページには遷移用の `URLSearchParams` を付与する。
 */
export function buildPaginationPages(
  current: ParsedQueryParams,
  totalCount: number,
) {
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor((current.offset ?? 0) / PAGE_SIZE) + 1),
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

    const params = new URLSearchParams();

    if (current.q) {
      params.set("q", current.q);
    }

    if (current.orders) {
      params.set("orders", current.orders);
    }

    const offset = (page - 1) * PAGE_SIZE;
    if (offset > 0) {
      params.set("offset", String(offset));
    }

    const search = params.toString();

    pages.push({
      kind: "page",
      page,
      label: String(page),
      params: search,
      isCurrent: page === currentPage,
    });

    previousPage = page;
  });

  return pages;
}
