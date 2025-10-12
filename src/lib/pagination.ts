import { z } from "zod";

export const PAGE_SIZE = 25;

export const ORDERABLE_FIELDS = ["title", "description", "author"] as const;

export type OrderField = (typeof ORDERABLE_FIELDS)[number];
export type OrderValue = OrderField | `-${OrderField}`;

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

export const orderSchema = searchParamValueSchema
  .transform((value) => value?.trim())
  .refine(
    (value): value is OrderValue | undefined => {
      if (!value) {
        return true;
      }

      const field = value.startsWith("-") ? value.slice(1) : value;
      return ORDERABLE_FIELDS.includes(field as OrderField);
    },
    {
      message: "Invalid order field",
    },
  )
  .transform((value) => value as OrderValue | undefined);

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

export function getOrderState(order?: OrderValue) {
  if (!order) {
    return { field: undefined, direction: undefined } as const;
  }

  const isDescending = order.startsWith("-");
  const field = (isDescending ? order.slice(1) : order) as OrderField;

  return {
    field,
    direction: isDescending ? ("desc" as const) : ("asc" as const),
  } as const;
}

export function getNextOrder(
  currentOrder: OrderValue | undefined,
  field: OrderField,
): OrderValue {
  if (currentOrder === field) {
    return `-${field}` as OrderValue;
  }

  if (currentOrder === `-${field}`) {
    return field;
  }

  return field;
}
