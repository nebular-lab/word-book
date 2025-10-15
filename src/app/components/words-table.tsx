"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DataTable } from "@/components/data-table/data-table";
import { Button } from "@/components/ui/button";
import type { Word } from "@/lib/schema/words";
import { DeleteWordButton } from "./delete-word-button";
import { SortableHeader } from "./sortable-header";

type WordsTableProps = {
  data: Word[];
};

export function WordsTable({ data }: WordsTableProps) {
  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={data}
        getRowId={(word) => word.id}
        emptyState="単語が見つかりませんでした。"
      />
    </div>
  );
}
const columns: ColumnDef<Word>[] = [
  {
    accessorKey: "title",
    header: () => <SortableHeader field="title" label="英語" />,
    meta: { sortable: true },
  },
  {
    accessorKey: "description",
    header: () => <SortableHeader field="description" label="日本語" />,
    meta: { sortable: true },
  },
  {
    accessorKey: "author",
    header: () => <SortableHeader field="author" label="作成者" />,
    meta: { sortable: true },
  },
  {
    id: "image",
    header: () => "画像",
    cell: ({ row }) => {
      const { imageUrl, title } = row.original;

      return imageUrl ? (
        <Image
          src={imageUrl.url}
          alt={title}
          width={56}
          height={56}
          className="size-14 rounded-md object-cover"
        />
      ) : null;
    },
  },
  {
    id: "actions",
    header: () => null,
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
  },
];
