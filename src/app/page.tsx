import Link from "next/link";

import { SearchForm } from "@/app/components/search-form";
import { WordsTable } from "@/app/components/words-table";
import { Button } from "@/components/ui/button";
import { microcmsClient } from "@/lib/microcms";
import type { Word } from "@/lib/schema/words";

async function getWords(
  searchParams: Record<string, string | string[] | undefined>,
): Promise<Word[]> {
  const result = await microcmsClient.getList<Word>({
    endpoint: "words",
    queries: { ...searchParams, limit: 25 },
  });

  return result.contents;
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const resolvedSearchParams = await searchParams;
  const words = await getWords(resolvedSearchParams);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-semibold">英単語帳一覧</h1>
        <div className="flex  gap-4">
          <SearchForm />
          <Button asChild>
            <Link href="/create">単語を作成</Link>
          </Button>
        </div>
      </div>
      <WordsTable data={words} />
    </main>
  );
}
