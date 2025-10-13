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
import { cn } from "@/lib/utils";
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
  const indicatorClasses = isActive
    ? "border-primary bg-primary/10 text-primary"
    : "border-border/60 text-muted-foreground";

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
      className={cn(
        "group inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isActive
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
      )}
      aria-pressed={isActive}
    >
      <span>{label}</span>
      <span
        className={cn(
          "flex size-6 items-center justify-center rounded-full border bg-background transition-colors group-hover:border-primary/70",
          indicatorClasses,
        )}
      >
        <ChevronDown
          className={cn(
            "size-3 transform-gpu transition-transform duration-300 ease-out",
            rotationClass,
          )}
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
