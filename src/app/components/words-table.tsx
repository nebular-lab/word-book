"use client";

import { SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

import {
  type ColumnDef,
  DataTable,
  SortableColumnHeader,
} from "@/components/data-table";
import { Button } from "@/components/ui/button";
import {
  getNextOrder,
  getOrderState,
  type OrderField,
  type OrderValue,
} from "@/lib/pagination";
import type { Word } from "@/lib/schema/words";

import { DeleteWordButton } from "./delete-word-button";

const ORDERABLE_COLUMN_LABELS: Record<OrderField, string> = {
  title: "英語",
  description: "日本語",
  author: "作成者",
};

export function WordsTable({
  data,
  currentOrder,
}: {
  data: Word[];
  currentOrder?: OrderValue;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { field: activeField, direction: rawDirection } =
    getOrderState(currentOrder);
  const direction = rawDirection ?? "asc";

  const searchParamsString = searchParams.toString();

  const createSortHref = useCallback(
    (field: OrderField) => {
      const params = new URLSearchParams(searchParamsString);
      const nextOrder = getNextOrder(currentOrder, field);
      params.delete("offset");
      params.set("orders", nextOrder);
      const query = Object.fromEntries(params.entries());

      return {
        pathname,
        query,
      } as const;
    },
    [currentOrder, pathname, searchParamsString],
  );

  const columns = useMemo<ColumnDef<Word, unknown>[]>(
    () => [
      {
        accessorKey: "title",
        header: () => (
          <SortableColumnHeader
            label={ORDERABLE_COLUMN_LABELS.title}
            href={createSortHref("title")}
            isActive={activeField === "title"}
            direction={direction}
          />
        ),
        cell: ({ row }) => row.original.title,
        enableSorting: false,
      },
      {
        accessorKey: "description",
        header: () => (
          <SortableColumnHeader
            label={ORDERABLE_COLUMN_LABELS.description}
            href={createSortHref("description")}
            isActive={activeField === "description"}
            direction={direction}
          />
        ),
        cell: ({ row }) => row.original.description,
        enableSorting: false,
      },
      {
        accessorKey: "author",
        header: () => (
          <SortableColumnHeader
            label={ORDERABLE_COLUMN_LABELS.author}
            href={createSortHref("author")}
            isActive={activeField === "author"}
            direction={direction}
          />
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
    ],
    [activeField, createSortHref, direction],
  );

  return (
    <DataTable
      columns={columns}
      data={data}
      getRowId={(word) => word.id}
      emptyState="単語が見つかりませんでした。"
    />
  );
}
