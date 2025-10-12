import Form from "next/form";
import type { ParsedQueryParams } from "@/components/data-table/query-param";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { SearchButton } from "./search-button";

type SearchFormProps = {
  query: ParsedQueryParams;
};

export function SearchForm({ query }: SearchFormProps) {
  return (
    <Form action="/" className="flex gap-2">
      {query.orders ? (
        <input type="hidden" name="orders" value={query.orders} />
      ) : null}
      <ButtonGroup>
        <Input
          type="text"
          name="q"
          placeholder="Search..."
          className="w-full"
          autoComplete="off"
          defaultValue={query.q ?? ""}
        />
        <SearchButton />
      </ButtonGroup>
    </Form>
  );
}
