import {
  createSearchParamsCache,
  parseAsInteger,
  parseAsString,
} from "nuqs/server";

export type ParsedQueryParams = {
  q?: string;
  orders?: string;
  offset?: number;
};

export function parseQueryParams(
  rawParams: Record<string, string | string[] | undefined>,
  allowedOrderFields: readonly string[],
): ParsedQueryParams {
  const cache = createSearchParamsCache({
    q: parseAsString,
    orders: parseAsString,
    offset: parseAsInteger,
  });

  const parsed = cache.parse(rawParams);

  return {
    q: parsed.q ?? undefined,
    orders: parsed.orders ?? undefined,
    offset: parsed.offset ?? undefined,
  };
}

export function nextSortDirection(
  currentOrders: string | undefined,
  field: string,
) {
  if (!currentOrders) {
    return "asc";
  }

  if (currentOrders === field) {
    return "desc";
  }

  if (currentOrders === `-${field}`) {
    return "asc";
  }

  return "asc";
}
