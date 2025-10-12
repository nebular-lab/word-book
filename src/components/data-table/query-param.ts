import { z } from "zod";

import { PAGE_SIZE } from "@/lib/pagination";

export type ParsedQueryParams = {
  q?: string;
  orders?: string;
  offset: number;
};

type RawQueryValue = string | string[] | undefined;

const rawQuerySchema = z
  .object({
    q: z.union([z.string(), z.array(z.string())]).optional(),
    orders: z.union([z.string(), z.array(z.string())]).optional(),
    offset: z.union([z.string(), z.array(z.string())]).optional(),
  })
  .strip();

function firstValue(value: RawQueryValue) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value ?? undefined;
}

function parseOrderValue<TField extends string>(
  raw: string | undefined,
  allowed: readonly TField[],
): string | undefined {
  if (!raw) {
    return undefined;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return undefined;
  }

  const descending = trimmed.startsWith("-");
  const candidate = descending ? trimmed.slice(1) : trimmed;

  if (!allowed.some((field) => field === candidate)) {
    return undefined;
  }

  return descending ? `-${candidate}` : candidate;
}

export function validateQuery(
  rawParams: Record<string, RawQueryValue>,
  allowedOrderFields: string[],
): ParsedQueryParams {
  const parsedRaw = rawQuerySchema.safeParse(rawParams);

  if (!parsedRaw.success) {
    return { offset: 0 };
  }

  const qRaw = firstValue(parsedRaw.data.q);
  const q = qRaw ? qRaw.trim() : undefined;

  const orders = parseOrderValue(
    firstValue(parsedRaw.data.orders),
    allowedOrderFields,
  );

  const offsetRaw = firstValue(parsedRaw.data.offset);
  const offset = (() => {
    if (!offsetRaw) {
      return 0;
    }

    const trimmed = offsetRaw.trim();
    if (!/^\d+$/.test(trimmed)) {
      return 0;
    }

    const value = Number(trimmed);

    if (!Number.isFinite(value) || value < 0) {
      return 0;
    }

    return value % PAGE_SIZE === 0 ? value : 0;
  })();

  return {
    q: q && q.length > 0 ? q : undefined,
    orders,
    offset,
  };
}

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

  return params;
}

export function buildSortParams<TField extends string>(
  current: ParsedQueryParams,
  field: TField,
  direction: "asc" | "desc",
) {
  const params = new URLSearchParams();

  if (current.q) {
    params.set("q", current.q);
  }

  const sortValue = direction === "desc" ? `-${field}` : field;
  params.set("orders", sortValue);

  if (current.offset > 0) {
    params.set("offset", String(current.offset));
  }

  return params;
}

export type PaginationPage =
  | {
      kind: "page";
      page: number;
      label: string;
      params: URLSearchParams;
      isCurrent: boolean;
    }
  | {
      kind: "ellipsis";
      key: string;
    };

export function buildPaginationPages(
  current: ParsedQueryParams,
  totalCount: number,
  pageSize = PAGE_SIZE,
) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor(current.offset / pageSize) + 1),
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

    const offset = (page - 1) * pageSize;
    if (offset > 0) {
      params.set("offset", String(offset));
    }

    pages.push({
      kind: "page",
      page,
      label: String(page),
      params,
      isCurrent: page === currentPage,
    });

    previousPage = page;
  });

  return { pages, totalPages };
}

export function getNextSortDirection<TField extends string>(
  current: ParsedQueryParams,
  field: TField,
) {
  if (!current.orders) {
    return "asc";
  }

  if (current.orders === field) {
    return "desc";
  }

  if (current.orders === `-${field}`) {
    return "asc";
  }

  return "asc";
}
