import { listWord } from "@/api/words";
import { SearchForm } from "@/app/components/search-form";
import { WordsTable } from "@/app/components/words-table";
import { PaginationController } from "@/components/data-table/pagination-controller";
import { buildPaginationPages } from "@/components/data-table/query-builders";
import { parseQueryParams } from "@/components/data-table/query-param";
import { H1 } from "@/components/typography/h1";
import { getVisibleRange } from "@/lib/pagination";
import { PaginationRange } from "../components/data-table/pagination-range";
import { AddButton } from "./components/add-button";

const WORD_ORDER_FIELDS = ["title", "description", "author"];

export default async function Home({ searchParams }: PageProps<"/">) {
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
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex justify-between">
        <H1>英単語帳一覧</H1>
        <div className="flex gap-4">
          <SearchForm query={parsedQueryParams} />
          <AddButton />
        </div>
      </div>
      <div className="flex items-center justify-between space-x-4">
        <PaginationRange
          firstItemIndex={firstItemIndex}
          lastItemIndex={lastItemIndex}
          totalCount={totalCount}
        />
        <PaginationController pages={pages} />
        <div/>
      </div>
      <WordsTable data={contents} query={parsedQueryParams} />
      <PaginationController pages={pages} />
      <PaginationRange
        firstItemIndex={firstItemIndex}
        lastItemIndex={lastItemIndex}
        totalCount={totalCount}
      />
    </main>
  );
}
