"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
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
import { getNextOrder } from "@/lib/pagination";
import { cn } from "@/lib/utils";

export type { ColumnDef } from "@tanstack/react-table";

export type DataTableProps<TData> = {
  columns: Array<ColumnDef<TData, unknown>>;
  data: TData[];
  getRowId?: (row: TData, index: number) => string;
  emptyState?: ReactNode;
  className?: string;
};

export function DataTable<TData>({
  columns,
  data,
  getRowId,
  emptyState,
  className,
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getRowId,
  });

  const rows = table.getRowModel().rows;
  const colSpan = table.getAllLeafColumns().length || 1;

  return (
    <div className={cn("overflow-hidden rounded-md border", className)}>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={colSpan}
                className="py-10 text-center text-sm"
              >
                {emptyState ?? "データが見つかりませんでした。"}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export type PaginationControlsProps = {
  totalCount: number;
  currentPage: number;
  pageSize: number;
  baseParams?: Record<string, string>;
  pathname?: string;
};

export function PaginationControls({
  totalCount,
  currentPage,
  pageSize,
  baseParams,
  pathname = "/",
}: PaginationControlsProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  if (totalPages <= 1) {
    return null;
  }

  const candidates = [
    1,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    totalPages,
  ];

  const pages = Array.from(
    new Set(candidates.filter((page) => page >= 1 && page <= totalPages)),
  ).sort((a, b) => a - b);

  const items: Array<
    { type: "page"; value: number } | { type: "ellipsis"; key: string }
  > = [];

  pages.forEach((page, index) => {
    const previous = pages[index - 1];

    if (previous !== undefined && page - previous > 1) {
      items.push({
        type: "ellipsis",
        key: `ellipsis-${previous}-${page}`,
      });
    }

    items.push({ type: "page", value: page });
  });

  return (
    <div className="flex items-center justify-end gap-2">
      {items.map((item) => {
        if (item.type === "ellipsis") {
          return (
            <span
              key={item.key}
              className="select-none px-2 text-sm text-muted-foreground"
            >
              …
            </span>
          );
        }

        const page = item.value;
        const isCurrent = page === currentPage;
        const query = new URLSearchParams(baseParams ?? undefined);

        if (page > 1) {
          query.set("offset", String((page - 1) * pageSize));
        } else {
          query.delete("offset");
        }

        const hrefQuery = Object.fromEntries(query.entries());

        return (
          <Button
            key={`page-${page}`}
            asChild
            variant={isCurrent ? "default" : "outline"}
            aria-current={isCurrent ? "page" : undefined}
          >
            <Link href={{ pathname, query: hrefQuery }}>{page}</Link>
          </Button>
        );
      })}
    </div>
  );
}

export type SortableColumnHeaderProps<TField extends string = string> = {
  field: TField;
  children: ReactNode;
  orderParamKey?: string;
  offsetParamKey?: string;
  className?: string;
};

export function SortableColumnHeader<TField extends string = string>({
  field,
  children,
  orderParamKey = "orders",
  offsetParamKey = "offset",
  className,
}: SortableColumnHeaderProps<TField>) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentOrder = searchParams.get(orderParamKey) ?? undefined;

  const isDescending = currentOrder === `-${field}`;
  const isAscending = currentOrder === field;
  const isActive = isDescending || isAscending;
  const direction = isDescending ? "desc" : "asc";

  const params = new URLSearchParams(searchParams.toString());
  if (offsetParamKey) {
    params.delete(offsetParamKey);
  }
  params.set(orderParamKey, getNextOrder(currentOrder, field));

  const href = {
    pathname,
    query: Object.fromEntries(params.entries()),
  } as const;

  const rotationClass =
    isActive && direction === "desc" ? "rotate-180" : "rotate-0";
  const borderClass = isActive ? "border-foreground" : "border-border/60";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 text-left font-medium",
        className,
      )}
    >
      <span>{children}</span>
      <span
        className={cn(
          "inline-flex size-6 items-center justify-center rounded-full border transition-colors",
          borderClass,
        )}
      >
        <ChevronDown
          className={cn(
            "size-3 transition-transform duration-200",
            rotationClass,
          )}
          aria-hidden
        />
      </span>
    </Link>
  );
}
