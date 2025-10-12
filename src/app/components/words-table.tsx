"use client";

import { CircleChevronDown, SquarePen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type ReadonlyURLSearchParams,
  usePathname,
  useSearchParams,
} from "next/navigation";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

type ColumnDef = {
  id: string;
  header: ReactNode;
  cell: (word: Word) => ReactNode;
};

type SortableHeaderProps = {
  field: OrderField;
  label: string;
  pathname: string;
  searchParams: ReadonlyURLSearchParams;
  currentOrder?: OrderValue;
  activeField?: OrderField;
  direction: "asc" | "desc";
};

function SortableHeader({
  field,
  label,
  pathname,
  searchParams,
  currentOrder,
  activeField,
  direction,
}: SortableHeaderProps) {
  const params = new URLSearchParams(searchParams.toString());
  const nextOrder = getNextOrder(currentOrder, field);
  params.delete("offset");
  params.set("orders", nextOrder);
  const query = Object.fromEntries(params.entries());
  const href = {
    pathname,
    query,
  } as const;

  const isActive = activeField === field;
  const rotationClass =
    isActive && direction === "desc" ? "rotate-180" : "rotate-0";
  const border = isActive ? "text" : "text-border";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-left font-medium"
      prefetch={false}
    >
      {label}
      <CircleChevronDown
        className={`size-6 transition-transform  ${rotationClass} ${border}`}
        aria-hidden
      />
    </Link>
  );
}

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

  const hasData = data.length > 0;

  const buildOrderableColumn = (field: OrderField): ColumnDef => ({
    id: field,
    header: (
      <SortableHeader
        field={field}
        label={ORDERABLE_COLUMN_LABELS[field]}
        pathname={pathname}
        searchParams={searchParams}
        currentOrder={currentOrder}
        activeField={activeField}
        direction={direction}
      />
    ),
    cell: (word) => word[field],
  });

  const columnDefs: ColumnDef[] = [
    buildOrderableColumn("title"),
    buildOrderableColumn("description"),
    buildOrderableColumn("author"),
    {
      id: "image",
      header: "画像",
      cell: (word) =>
        word.imageUrl ? (
          <Image
            src={word.imageUrl.url}
            alt={word.title}
            width={56}
            height={56}
            className="size-14 rounded-md object-cover"
          />
        ) : null,
    },
    {
      id: "actions",
      header: null,
      cell: (word) => (
        <div className="flex gap-2">
          <Button asChild size="icon" variant="outline">
            <Link href={`/${word.id}`}>
              <SquarePen />
            </Link>
          </Button>
          <DeleteWordButton wordId={word.id} />
        </div>
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {columnDefs.map(({ id, header }) => (
              <TableHead key={id}>{header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {hasData ? (
            data.map((word) => (
              <TableRow key={word.id}>
                {columnDefs.map(({ id, cell }) => (
                  <TableCell key={id}>{cell(word)}</TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columnDefs.length}
                className="py-10 text-center text-sm"
              >
                単語が見つかりませんでした。
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
