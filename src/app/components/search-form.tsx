"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";

export function SearchForm() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [queryValue, setQueryValue] = useState(
    () => searchParams.get("q") ?? "",
  );

  const handleChange = useCallback(
    (value: string) => {
      setQueryValue(value);

      const nextParams = new URLSearchParams(searchParams.toString());
      if (value) {
        nextParams.set("q", value);
      } else {
        nextParams.delete("q");
      }

      const query = nextParams.toString();
      const currentQuery = searchParams.toString();
      if (query === currentQuery) {
        return;
      }
      const target = query ? `${pathname}?${query}` : pathname;
      router.replace(target);
    },
    [pathname, router, searchParams],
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
          value={queryValue}
          onChange={(event) => handleChange(event.target.value)}
        />
      </ButtonGroup>
    </div>
  );
}
