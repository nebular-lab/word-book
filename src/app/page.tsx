import { listWord } from "@/api/words";
import { SearchForm } from "@/app/components/search-form";
import { WordsTable } from "@/app/components/words-table";
import { PaginationController } from "@/components/data-table/pagination-controller";
import { buildPaginationPages } from "@/components/data-table/query-builders";
import { validateQuery } from "@/components/data-table/query-param";
import { H1 } from "@/components/typography/h1";
import { getVisibleRange } from "@/lib/pagination";
import { PaginationRange } from "../components/data-table/pagination-range";
import { AddButton } from "./components/add-button";

const WORD_ORDER_FIELDS = ["title", "description", "author"];

export default async function Home({ searchParams }: PageProps<"/">) {
  const resolvedSearchParams = await searchParams;
  const parsed = validateQuery(resolvedSearchParams, WORD_ORDER_FIELDS);

  const { q, orders, offset } = parsed;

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

  const pages = buildPaginationPages(parsed, totalCount);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <H1>英単語帳一覧</H1>
        </div>
        <div className="flex gap-4">
          <SearchForm query={parsed} />
          <AddButton />
        </div>
      </div>
      <WordsTable data={contents} query={parsed} totalCount={totalCount} />
      <PaginationController pages={pages} />
      <PaginationRange
        firstItemIndex={firstItemIndex}
        lastItemIndex={lastItemIndex}
        totalCount={totalCount}
      />
    </main>
  );
}
