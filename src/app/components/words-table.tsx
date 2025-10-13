"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ChevronDown, SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { parseAsInteger, parseAsString, useQueryState } from "nuqs";
import { useMemo } from "react";
import { DataTable } from "@/components/data-table/data-table";
import { nextSortDirection } from "@/components/data-table/query-param";
import { Button } from "@/components/ui/button";
import type { Word } from "@/lib/schema/words";
import { DeleteWordButton } from "./delete-word-button";

type WordsTableProps = {
  data: Word[];
};

function SortableHeader({ field, label }: { field: string; label: string }) {
  const [q] = useQueryState("q", parseAsString);
  const [offset] = useQueryState("offset", parseAsInteger);
  const [currentOrders] = useQueryState("orders", parseAsString);

  const nextDirection = nextSortDirection(currentOrders ?? undefined, field);
  const nextOrdersValue = nextDirection === "asc" ? field : `-${field}`;

  const descendingValue = `-${field}`;
  const isActive = currentOrders === field || currentOrders === descendingValue;
  const rotationClass =
    isActive && currentOrders === descendingValue ? "rotate-180" : "rotate-0";
  const borderClass = isActive ? "border-foreground" : "border-border/60";

  const searchParams = new URLSearchParams();
  if (q) {
    searchParams.set("q", q);
  }
  if (offset) {
    searchParams.set("offset", String(offset));
  }
  searchParams.set("orders", nextOrdersValue);
  const search = searchParams.toString();

  return (
    <Link
      href={search ? `/?${search}` : "/"}
      className="inline-flex items-center gap-1 text-left font-medium"
      aria-pressed={isActive}
    >
      <span>{label}</span>
      <span
        className={`inline-flex size-6 items-center justify-center rounded-full border transition-colors ${borderClass}`}
      >
        <ChevronDown
          className={`size-3 transition-transform duration-200 ${rotationClass}`}
          aria-hidden
        />
      </span>
    </Link>
  );
}

export function WordsTable({ data }: WordsTableProps) {
  const columns = useMemo<ColumnDef<Word>[]>(
    () => [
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
    ],
    [],
  );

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
