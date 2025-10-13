import { z } from "zod";

import { PAGE_SIZE } from "@/lib/pagination";

export type ParsedQueryParams = {
  q?: string;
  orders?: string;
  offset?: number;
};

const queryParamSchema = z.union([z.string(), z.array(z.string())]).optional();

const rawQuerySchema = z
  .object({
    q: queryParamSchema,
    orders: queryParamSchema,
    offset: queryParamSchema,
  })
  .strip();

type RawQueryValue = z.infer<typeof queryParamSchema>;

function firstValue(value: RawQueryValue) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

function parseOrderValue(raw: string | undefined, allowed: string[]) {
  if (!raw) {
    return undefined;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return undefined;
  }

  const descending = trimmed.startsWith("-");
  const candidate = descending ? trimmed.slice(1) : trimmed;

  if (!allowed.includes(candidate)) {
    return undefined;
  }

  return descending ? `-${candidate}` : candidate;
}

export function parseQueryParams(
  rawParams: Record<string, RawQueryValue>,
  allowedOrderFields: string[],
): ParsedQueryParams {
  const parsedRaw = rawQuerySchema.safeParse(rawParams);

  if (!parsedRaw.success) {
    return {};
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
      return undefined;
    }

    const trimmed = offsetRaw.trim();
    if (!/^[0-9]+$/.test(trimmed)) {
      return undefined;
    }

    const value = Number(trimmed);

    if (!Number.isFinite(value) || value < 0) {
      return undefined;
    }

    return value % PAGE_SIZE === 0 ? value : undefined;
  })();

  return {
    q: q && q.length > 0 ? q : undefined,
    orders,
    offset,
  };
}

export function nextSortDirection(current: ParsedQueryParams, field: string) {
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
