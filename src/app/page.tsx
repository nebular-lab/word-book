import Link from "next/link";

import { SearchForm } from "@/app/components/search-form";
import { WordsTable } from "@/app/components/words-table";
import { validateQuery } from "@/components/data-table/query-param";
import { Button } from "@/components/ui/button";
import { microcmsClient } from "@/lib/microcms";
import { getVisibleRange, PAGE_SIZE } from "@/lib/pagination";
import type { Word } from "@/lib/schema/words";

async function getWords({
  searchQuery,
  offset,
  order,
}: {
  searchQuery?: string;
  offset: number;
  order?: string;
}) {
  const queries: Record<string, string | number> = {
    limit: PAGE_SIZE,
    offset,
  };

  if (searchQuery) {
    queries.q = searchQuery;
  }

  if (order) {
    queries.orders = order;
  }

  return microcmsClient.getList<Word>({
    endpoint: "words",
    queries,
  });
}

const WORD_ORDER_FIELDS = ["title", "description", "author"];

export default async function Home({ searchParams }: PageProps<"/">) {
  const resolvedSearchParams = await searchParams;
  const parsed = validateQuery(resolvedSearchParams, WORD_ORDER_FIELDS);

  const searchQuery = parsed.q;
  const order = parsed.orders;
  const offset = parsed.offset;

  const { contents, totalCount } = await getWords({
    searchQuery,
    offset,
    order,
  });

  const { firstItemIndex, lastItemIndex } = getVisibleRange({
    totalCount,
    offset,
    length: contents.length,
  });

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">英単語帳一覧</h1>
        </div>
        <div className="flex gap-4">
          <SearchForm query={parsed} />
          <Button asChild>
            <Link href="/create">単語を作成</Link>
          </Button>
        </div>
      </div>
      <WordsTable data={contents} query={parsed} totalCount={totalCount} />
      <p className="text-center text-sm text-muted-foreground">
        全{totalCount}件中 {firstItemIndex}〜{lastItemIndex}件を表示
      </p>
    </main>
  );
}
