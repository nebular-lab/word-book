"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ChevronDown, SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { DataTable } from "@/components/data-table/data-table";
import { PaginationController } from "@/components/data-table/pagination-controller";
import {
  buildPaginationPages,
  buildSortParams,
} from "@/components/data-table/query-builders";
import {
  nextSortDirection,
  type ParsedQueryParams,
} from "@/components/data-table/query-param";
import { Button } from "@/components/ui/button";
import type { Word } from "@/lib/schema/words";
import { DeleteWordButton } from "./delete-word-button";

type WordsTableProps = {
  data: Word[];
  query: ParsedQueryParams;
  totalCount: number;
};

function SortableHeader({
  field,
  label,
  query,
}: {
  field: string;
  label: string;
  query: ParsedQueryParams;
}) {
  const nextDirection = nextSortDirection(query, field);
  const params = buildSortParams(query, field, nextDirection);
  const queryObject = Object.fromEntries(params.entries());

  const currentOrder = query.orders;
  const descendingValue = `-${field}`;
  const isActive = currentOrder === field || currentOrder === descendingValue;
  const rotationClass =
    isActive && currentOrder === descendingValue ? "rotate-180" : "rotate-0";
  const borderClass = isActive ? "border-foreground" : "border-border/60";

  return (
    <Link
      href={{ pathname: "/", query: queryObject }}
      className="inline-flex items-center gap-1 text-left font-medium"
      prefetch={false}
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

export function WordsTable({ data, query, totalCount }: WordsTableProps) {
  const columns = useMemo<ColumnDef<Word, unknown>[]>(
    () => [
      {
        accessorKey: "title",
        header: () => (
          <SortableHeader field="title" label="英語" query={query} />
        ),
        cell: ({ row }) => row.original.title,
        meta: { sortable: true },
      },
      {
        accessorKey: "description",
        header: () => (
          <SortableHeader field="description" label="日本語" query={query} />
        ),
        cell: ({ row }) => row.original.description,
        meta: { sortable: true },
      },
      {
        accessorKey: "author",
        header: () => (
          <SortableHeader field="author" label="作成者" query={query} />
        ),
        cell: ({ row }) => row.original.author,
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
    [query],
  );

  const { pages } = useMemo(
    () => buildPaginationPages(query, totalCount),
    [query, totalCount],
  );

  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={data}
        getRowId={(word) => word.id}
        emptyState="単語が見つかりませんでした。"
      />
      <PaginationController pages={pages} />
    </div>
  );
}
