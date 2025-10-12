import { z } from "zod";

export const PAGE_SIZE = 25;

export const searchParamValueSchema = z
  .union([z.string(), z.array(z.string())])
  .optional()
  .transform((value) => (Array.isArray(value) ? value[0] : value));

export const offsetSchema = searchParamValueSchema
  .refine((value) => value === undefined || /^[1-9]\d*$/.test(value), {
    message: "Offset must be a positive integer",
  })
  .transform((value) => (value === undefined ? undefined : Number(value)))
  .refine(
    (value) => value === undefined || (value % PAGE_SIZE === 0 && value >= 0),
    {
      message: `Offset must be a multiple of ${PAGE_SIZE}`,
    },
  )
  .transform((value) => value ?? 0);

export const orderSchema = searchParamValueSchema.transform((value) =>
  value?.trim(),
);

export const paginationSearchParamsSchema = z.object({
  q: searchParamValueSchema.transform((value) => {
    const trimmed = value?.trim();
    return trimmed && trimmed.length > 0 ? trimmed : undefined;
  }),
  offset: offsetSchema,
  orders: orderSchema,
});

export function getCurrentPage(offset: number) {
  return Math.floor(offset / PAGE_SIZE) + 1;
}

export function getVisibleRange({
  totalCount,
  offset,
  length,
}: {
  totalCount: number;
  offset: number;
  length: number;
}) {
  const firstItemIndex = totalCount === 0 ? 0 : offset + 1;
  const lastItemIndex = Math.min(offset + length, totalCount);

  return { firstItemIndex, lastItemIndex };
}

export function getOrderState(order?: string) {
  if (!order) {
    return { field: undefined, direction: undefined };
  }

  const isDescending = order.startsWith("-");
  const field = isDescending ? order.slice(1) : order;

  return {
    field,
    direction: isDescending ? ("desc" as const) : ("asc" as const),
  } as const;
}

export function getNextOrder(
  currentOrder: string | undefined,
  field: string,
): string {
  if (currentOrder === field) {
    return `-${field}`;
  }

  if (currentOrder === `-${field}`) {
    return field;
  }

  return field;
}
