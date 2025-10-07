import Form from "next/form";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { SearchButton } from "./search-button";

export function SearchForm() {
  return (
    <Form action="/" className="flex gap-2">
      <ButtonGroup>
        <Input
          type="text"
          name="q"
          placeholder="Search..."
          className="w-full"
          autoComplete="off"
        />
        <SearchButton />
      </ButtonGroup>
    </Form>
  );
}
