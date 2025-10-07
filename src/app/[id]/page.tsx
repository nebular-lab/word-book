import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { microcmsClient } from "@/lib/microcms";
import type { Word } from "@/lib/schema/words";

import { EditWordForm } from "./_form";

async function getWord(id: string): Promise<Word | null> {
  try {
    const word = await microcmsClient.get<Word>({
      endpoint: "words",
      contentId: id,
    });

    return word;
  } catch (error) {
    console.error(`Failed to fetch word ${id}`, error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: PageProps<"/[id]">): Promise<Metadata> {
  const id = (await params).id;
  const word = await getWord(id);

  if (!word) {
    return {
      title: "Word not found",
    };
  }

  return {
    title: `Edit ${word.title}`,
  };
}

export default async function EditWordPage({ params }: PageProps<"/[id]">) {
  const id = (await params).id;
  const word = await getWord(id);

  if (!word) {
    notFound();
  }

  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-4xl items-start justify-center px-6 py-12">
      <div className="flex w-full flex-col gap-4">
        <Button asChild variant="ghost" className="w-fit px-0">
          <Link href="/">
            <ArrowLeft className="size-4" />
            一覧に戻る
          </Link>
        </Button>
        <EditWordForm wordId={word.id} defaultValue={word} />
      </div>
    </section>
  );
}
