"use client";

import { parseAsString, useQueryStates } from "nuqs";
import { Input } from "@/components/ui/input";

export function SearchForm() {
  const [{ q }, setQueryParams] = useQueryStates(
    {
      q: parseAsString,
      offset: parseAsString,
    },
    {
      shallow: false,
    },
  );

  const handleChange = (value: string) => {
    setQueryParams((previous) => ({
      ...previous,
      q: value ? value : null,
      offset: null,
    }));
  };

  return (
    <Input
      type="text"
      name="q"
      placeholder="Search..."
      className="w-full"
      autoComplete="off"
      value={q ?? ""}
      onChange={(event) => handleChange(event.target.value)}
    />
  );
}
