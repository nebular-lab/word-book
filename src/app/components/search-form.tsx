"use client";

import { useDebounceEffect } from "ahooks";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { buildSearchParams } from "@/components/data-table/query-builders";
import type { ParsedQueryParams } from "@/components/data-table/query-param";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";

type SearchFormProps = {
  query: ParsedQueryParams;
};

export function SearchForm({ query }: SearchFormProps) {
  const router = useRouter();
  const [value, setValue] = useState(query.q ?? "");

  useDebounceEffect(
    () => {
      const searchParams = buildSearchParams(query, value).toString();
      router.push(searchParams ? `/?${searchParams}` : "/", { scroll: false });
    },
    [router, value],
    { wait: 300 },
  );

  return (
    <div className="flex gap-2">
      <ButtonGroup>
        <Input
          type="text"
          name="q"
          placeholder="Search..."
          className="w-full"
          autoComplete="off"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </ButtonGroup>
    </div>
  );
}
