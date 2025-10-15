export type ParsedQueryParams = {
  q?: string;
  orders?: string;
  offset?: number;
};

export function parseQueryParams(
  rawParams: Record<string, string | string[] | undefined>,
  allowedOrderFields: readonly string[],
): ParsedQueryParams {
  const toOptionalString = (value: string | string[] | undefined) => {
    if (Array.isArray(value)) {
      return value[0] ?? undefined;
    }
    return value ?? undefined;
  };

  const q = toOptionalString(rawParams.q);

  const ordersCandidate = toOptionalString(rawParams.orders);
  const isAllowedOrders = (candidate: string | undefined) => {
    if (!candidate) {
      return false;
    }
    const field = candidate.startsWith("-") ? candidate.slice(1) : candidate;
    return allowedOrderFields.includes(field);
  };
  const orders = isAllowedOrders(ordersCandidate) ? ordersCandidate : undefined;

  const offsetValue = toOptionalString(rawParams.offset);
  const offset =
    offsetValue !== undefined && /^-?\d+$/.test(offsetValue)
      ? Number(offsetValue)
      : undefined;

  return {
    q: q ?? undefined,
    orders,
    offset,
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
