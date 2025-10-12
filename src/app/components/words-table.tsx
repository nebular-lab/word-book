"use client";

import { SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  type ColumnDef,
  DataTable,
  SortableColumnHeader,
} from "@/components/data-table";
import { Button } from "@/components/ui/button";
import type { Word } from "@/lib/schema/words";

import { DeleteWordButton } from "./delete-word-button";

const columns: ColumnDef<Word>[] = [
  {
    accessorKey: "title",
    header: () => (
      <SortableColumnHeader field="title">日本語</SortableColumnHeader>
    ),
    cell: ({ row }) => row.original.title,
    enableSorting: false,
  },
  {
    accessorKey: "description",
    header: () => (
      <SortableColumnHeader field="description">英語</SortableColumnHeader>
    ),
    cell: ({ row }) => row.original.description,
    enableSorting: false,
  },
  {
    accessorKey: "author",
    header: () => (
      <SortableColumnHeader field="author">作成者</SortableColumnHeader>
    ),
    cell: ({ row }) => row.original.author,
    enableSorting: false,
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
    enableSorting: false,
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
    enableSorting: false,
  },
];

export function WordsTable({ data }: { data: Word[] }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      getRowId={(word) => word.id}
      emptyState="単語が見つかりませんでした。"
    />
  );
}
