import { listWord } from "@/api/words";
import { WordsTable } from "@/app/components/words-table";
import { PaginationController } from "@/components/data-table/pagination-controller";
import { PaginationRange } from "@/components/data-table/pagination-range";
import { buildPaginationPages } from "@/components/data-table/query-builders";
import { parseQueryParams } from "@/components/data-table/query-param";
import { getVisibleRange } from "@/lib/pagination";
import { WORD_ORDER_FIELDS } from "@/lib/word-order-fields";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const WordsTableContainer = async ({ searchParams }: Props) => {
  const resolvedSearchParams = await searchParams;

  const parsedQueryParams = parseQueryParams(
    resolvedSearchParams,
    WORD_ORDER_FIELDS,
  );

  const { q, orders, offset } = parsedQueryParams;

  const { contents, totalCount } = await listWord({
    q,
    offset,
    orders,
  });

  const { firstItemIndex, lastItemIndex } = getVisibleRange({
    totalCount,
    offset,
    length: contents.length,
  });

  const pages = buildPaginationPages(parsedQueryParams, totalCount);

  return (
    <>
      <div className="flex items-center justify-end space-x-4">
        <PaginationRange
          firstItemIndex={firstItemIndex}
          lastItemIndex={lastItemIndex}
          totalCount={totalCount}
        />
        <PaginationController pages={pages} />
      </div>
      <WordsTable data={contents} />

      <div className="flex items-center justify-end space-x-4">
        <PaginationRange
          firstItemIndex={firstItemIndex}
          lastItemIndex={lastItemIndex}
          totalCount={totalCount}
        />
        <PaginationController pages={pages} />
      </div>
    </>
  );
};
