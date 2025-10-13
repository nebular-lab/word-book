"use client";

import { parseAsString, useQueryState } from "nuqs";

import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";

export function SearchForm() {
  const [queryValue, setQueryValue] = useQueryState(
    "q",
    parseAsString.withOptions({ shallow: false }),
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
          value={queryValue ?? ""}
          onChange={(event) => setQueryValue(event.target.value)}
        />
      </ButtonGroup>
    </div>
  );
}
