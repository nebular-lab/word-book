export const PAGE_SIZE = 25;

export function getVisibleRange({
  totalCount,
  offset = 0,
  length,
}: {
  totalCount: number;
  offset?: number;
  length: number;
}) {
  const firstItemIndex = totalCount === 0 ? 0 : offset + 1;
  const lastItemIndex = Math.min(offset + length, totalCount);

  return { firstItemIndex, lastItemIndex };
}
