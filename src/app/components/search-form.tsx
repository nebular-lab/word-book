import Form from "next/form";

import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";

import { SearchButton } from "./search-button";

type SearchFormProps = {
  defaultValue?: string;
  order?: string;
};

export function SearchForm({ defaultValue, order }: SearchFormProps) {
  return (
    <Form action="/" className="flex gap-2">
      {order ? <input type="hidden" name="orders" value={order} /> : null}
      <ButtonGroup>
        <Input
          type="text"
          name="q"
          placeholder="Search..."
          className="w-full"
          autoComplete="off"
          defaultValue={defaultValue}
        />
        <SearchButton />
      </ButtonGroup>
    </Form>
  );
}
