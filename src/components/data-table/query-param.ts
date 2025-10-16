export type QueryParams = {
  q?: string;
  orders?: string;
  offset?: number;
};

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
