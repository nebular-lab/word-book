"use client";
import { Search } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export function SearchButton() {
  const status = useFormStatus();
  return (
    <Button type="submit" variant="outline">
      {status.pending ? <Spinner /> : <Search />}
    </Button>
  );
}
