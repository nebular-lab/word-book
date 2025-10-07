"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import type { Word } from "@/lib/schema/words";
import { DeleteWordButton } from "./delete-word-button";

// const deleteWordAction = async (wordId: string) => {
//   "use server";
//   await deleteWord(wordId);
// };

const columns: ColumnDef<Word>[] = [
  {
    accessorKey: "title",
    header: "英語",
  },
  {
    accessorKey: "description",
    header: "日本語",
  },
  {
    accessorKey: "author",
    header: "作成者",
  },
  {
    accessorKey: "imageUrl",
    header: "画像",
    cell: ({ row }) => {
      const imageUrl = row.original.imageUrl;
      return imageUrl ? (
        <Image
          src={imageUrl.url}
          alt={row.original.title}
          width={50}
          height={50}
          className="rounded-md"
        />
      ) : null;
    },
  },
  {
    id: "button-group",
    cell: ({ row }) => (
      <div className="flex gap-2">
        <Button asChild size="icon" variant="outline">
          <Link href={`/${row.original.id}`}>
            <SquarePen />
          </Link>
        </Button>
        <DeleteWordButton wordId={row.original.id} />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
];

export function WordsTable({ data }: { data: Word[] }) {
  return <DataTable columns={columns} data={data} />;
}
