import { Suspense } from "react";
import { SearchForm } from "@/app/components/search-form";
import { H1 } from "@/components/typography/h1";
import { AddButton } from "./components/add-button";
import { WordsTableContainer } from "./components/words-table-container";

export default async function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex justify-between">
        <H1>英単語帳一覧</H1>
        <div className="flex gap-4">
          <SearchForm />
          <AddButton />
        </div>
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <WordsTableContainer searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
