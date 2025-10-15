import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWord } from "@/api/words";
import { BackToHomeButton } from "../../components/back-to-home-button";
import { EditWordForm } from "./components/form";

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
    <section className="mx-auto  w-full max-w-4xl items-start justify-center px-6 py-12 space-y-4">
      <BackToHomeButton />
      <EditWordForm wordId={word.id} defaultValue={word} />
    </section>
  );
}
