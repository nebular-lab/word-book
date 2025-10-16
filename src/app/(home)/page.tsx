import { Suspense } from "react";
import { SearchForm } from "@/app/(home)/components/search-form";
import { PageCenterSpinner } from "@/components/page-center-spinner";
import { H1 } from "@/components/typography/h1";
import { queryParamsCache } from "@/lib/query-params-cache";
import { ToCreateLinkButton } from "./components/to-create-link-button";
import { WordsTableContainer } from "./components/words-table-container";

export default async function Page({ searchParams }: PageProps<"/">) {
  const { q, orders, offset } = await queryParamsCache.parse(searchParams);

  return (
    <main className="mx-auto flex h-full w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex justify-between">
        <H1>英単語帳一覧</H1>
        <div className="flex gap-4">
          <SearchForm />
          <ToCreateLinkButton />
        </div>
      </div>

      <Suspense key={`${q}${orders}${offset}`} fallback={<PageCenterSpinner />}>
        <WordsTableContainer />
      </Suspense>
    </main>
  );
}
