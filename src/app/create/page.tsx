import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { CreateWordForm } from "./components/form";

export default function CreatePage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-4xl items-start justify-center px-6 py-12">
      <div className="flex w-full flex-col gap-4">
        <Button asChild variant="ghost" className="w-fit px-0">
          <Link href="/">
            <ArrowLeft className="size-4" />
            一覧に戻る
          </Link>
        </Button>
        <CreateWordForm />
      </div>
    </section>
  );
}
