import Link from "next/link";
import { redirect } from "next/navigation";

import { PaginationControls } from "@/app/components/pagination-controls";
import { SearchForm } from "@/app/components/search-form";
import { WordsTable } from "@/app/components/words-table";
import { Button } from "@/components/ui/button";
import { microcmsClient } from "@/lib/microcms";
import {
  getCurrentPage,
  getVisibleRange,
  type OrderValue,
  offsetSchema,
  orderSchema,
  PAGE_SIZE,
  paginationSearchParamsSchema,
  searchParamValueSchema,
} from "@/lib/pagination";
import type { Word } from "@/lib/schema/words";

async function getWords({
  searchQuery,
  offset,
  order,
}: {
  searchQuery?: string;
  offset: number;
  order?: OrderValue;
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

export default async function Home({ searchParams }: PageProps<"/">) {
  const resolvedSearchParams = await searchParams;
  const parseResult =
    paginationSearchParamsSchema.safeParse(resolvedSearchParams);

  if (!parseResult.success) {
    const params = new URLSearchParams();

    const qValue = searchParamValueSchema.parse(resolvedSearchParams.q)?.trim();
    if (qValue) {
      params.set("q", qValue);
    }

    const orderResult = orderSchema.safeParse(resolvedSearchParams.orders);
    if (orderResult.success && orderResult.data) {
      params.set("orders", orderResult.data);
    }

    const offsetResult = offsetSchema.safeParse(resolvedSearchParams.offset);
    if (offsetResult.success && offsetResult.data > 0) {
      params.set("offset", String(offsetResult.data));
    }

    redirect(params.size ? `/?${params.toString()}` : "/");
  }

  const searchQuery = parseResult.data.q;
  const order = parseResult.data.orders;
  const offset = parseResult.data.offset;

  const { contents, totalCount } = await getWords({
    searchQuery,
    offset,
    order,
  });

  const currentPage = getCurrentPage(offset);
  const searchFormValue = parseResult.data.q ?? "";
  const { firstItemIndex, lastItemIndex } = getVisibleRange({
    totalCount,
    offset,
    length: contents.length,
  });
  const baseQueryParams: Record<string, string> = {};

  if (searchQuery) {
    baseQueryParams.q = searchQuery;
  }

  if (order) {
    baseQueryParams.orders = order;
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">英単語帳一覧</h1>
        </div>
        <div className="flex gap-4">
          <SearchForm defaultValue={searchFormValue} order={order} />
          <Button asChild>
            <Link href="/create">単語を作成</Link>
          </Button>
        </div>
      </div>
      <WordsTable data={contents} currentOrder={order} />
      <div className="flex flex-col items-center gap-2">
        <PaginationControls
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
          totalCount={totalCount}
          baseParams={baseQueryParams}
        />
        <p className="text-sm text-muted-foreground">
          全{totalCount}件中 {firstItemIndex}〜{lastItemIndex}件を表示
        </p>
      </div>
    </main>
  );
}
