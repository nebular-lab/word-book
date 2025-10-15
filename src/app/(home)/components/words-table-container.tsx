import { listWord } from "@/api/words";
import { WordsTable } from "@/app/(home)/components/words-table";
import { PaginationController } from "@/components/data-table/pagination-controller";
import { PaginationRange } from "@/components/data-table/pagination-range";
import { buildPaginationPages } from "@/components/data-table/query-builders";
import type { QueryParams } from "@/components/data-table/query-param";
import { getVisibleRange } from "@/lib/pagination";

type Props = {
  queryParams: QueryParams;
};

export const WordsTableContainer = async ({ queryParams }: Props) => {
  const { q, orders, offset } = queryParams;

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

  const pages = buildPaginationPages(queryParams, totalCount);

  if (totalCount === 0) {
    return <p className="text-center pt-4">データが見つかりませんでした。</p>;
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <PaginationRange
          firstItemIndex={firstItemIndex}
          lastItemIndex={lastItemIndex}
          totalCount={totalCount}
        />
        <PaginationController pages={pages} />
        <div className="w-60" />
      </div>
      <WordsTable data={contents} />

      <div className="flex items-center justify-between">
        <PaginationRange
          firstItemIndex={firstItemIndex}
          lastItemIndex={lastItemIndex}
          totalCount={totalCount}
        />
        <PaginationController pages={pages} />
        <div className="w-60" />
      </div>
    </>
  );
};
