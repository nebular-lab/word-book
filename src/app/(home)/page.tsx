import { Suspense } from "react";
import { SearchForm } from "@/app/(home)/components/search-form";
import { parseQueryParams } from "@/components/data-table/query-param";
import { PageCenterSpinner } from "@/components/page-center-spinner";
import { H1 } from "@/components/typography/h1";
import { WORD_ORDER_FIELDS } from "@/lib/word-order-fields";
import { AddButton } from "./components/add-button";
import { WordsTableContainer } from "./components/words-table-container";

export default async function Home({ searchParams }: PageProps<"/">) {
  const resolvedSearchParams = await searchParams;

  const parsedQueryParams = parseQueryParams(
    resolvedSearchParams,
    WORD_ORDER_FIELDS,
  );

  const { q, orders, offset } = parsedQueryParams;

  return (
    <main className="mx-auto flex h-full w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex justify-between">
        <H1>英単語帳一覧</H1>
        <div className="flex gap-4">
          <SearchForm />
          <AddButton />
        </div>
      </div>

      <Suspense key={`${q}${orders}${offset}`} fallback={<PageCenterSpinner />}>
        <WordsTableContainer queryParams={parsedQueryParams} />
      </Suspense>
    </main>
  );
}
