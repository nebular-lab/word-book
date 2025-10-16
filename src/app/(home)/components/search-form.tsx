// src/app/(home)/components/search-form.tsx
// Point: ユーザー操作が必要のため、クライアントコンポーネントにする。
"use client";

import { parseAsString, useQueryStates } from "nuqs";
import { Input } from "@/components/ui/input";

export function SearchForm() {
  // Point: nuqsを使うことで、ReactのuseStateのようにクエリパラメータを扱える。
  const [{ q }, setQueryParams] = useQueryStates({ q: parseAsString, offset: parseAsString }, { shallow: false });

  const handleChange = (value: string) => {
    setQueryParams((previous) => ({
      ...previous,
      q: value ? value : null,
      offset: null,
    }));
  };
  return (
    <Input type="text" placeholder="Search..." value={q ?? ""} onChange={(event) => handleChange(event.target.value)} />
  );
}
