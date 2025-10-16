"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";

export function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete("offset");
    if (value) {
      nextParams.set("q", value);
    } else {
      nextParams.delete("q");
    }

    const query = nextParams.toString();
    router.replace(`/?${query}`);
  };

  return (
    <Input
      type="text"
      name="q"
      placeholder="Search..."
      className="w-full"
      autoComplete="off"
      defaultValue={searchParams.get("q") ?? ""}
      onChange={(event) => handleChange(event.target.value)}
    />
  );
}
