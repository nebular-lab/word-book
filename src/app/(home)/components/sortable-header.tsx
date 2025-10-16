"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { nextSortDirection } from "@/components/data-table/query-param";
import { cn } from "@/lib/utils";

export function SortableHeader({
  field,
  label,
}: {
  field: string;
  label: string;
}) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q");
  const offset = searchParams.get("offset");
  const currentOrders = searchParams.get("orders") ?? undefined;

  const nextDirection = nextSortDirection(currentOrders, field);
  const nextOrdersValue = nextDirection === "asc" ? field : `-${field}`;

  const descendingValue = `-${field}`;
  const isActive = currentOrders === field || currentOrders === descendingValue;
  const rotationClass =
    isActive && currentOrders === descendingValue ? "rotate-180" : "rotate-0";
  const indicatorClasses = isActive
    ? "border-primary bg-primary/10 text-primary"
    : "border-border/60 text-muted-foreground";

  const nextParams = new URLSearchParams();
  if (q) {
    nextParams.set("q", q);
  }
  if (offset) {
    nextParams.set("offset", offset);
  }
  nextParams.set("orders", nextOrdersValue);
  const search = nextParams.toString();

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
      prefetch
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
