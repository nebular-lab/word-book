"use client";

import { useForm } from "@conform-to/react/future";
import Form from "next/form";
import { useActionState } from "react";
import { createWord } from "@/api/words";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createWordSchema } from "@/lib/schema/words";

export function CreateWordForm() {
  const [lastResult, action, isPending] = useActionState(createWord, null);
  const { form, fields } = useForm({
    lastResult,
    shouldRevalidate: "onInput",
    schema: createWordSchema,
  });

  return (
    <Form {...form.props} action={action}>
      <Card>
        <CardHeader>
          <CardTitle>編集</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor={fields.title.id}>英語</FieldLabel>
                <Input
                  id={fields.title.id}
                  name={fields.title.name}
                  defaultValue={fields.title.defaultValue}
                />
                <FieldError>{fields.title.errors?.at(0)}</FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor={fields.description.id}>日本語</FieldLabel>
                <Input
                  id={fields.description.id}
                  name={fields.description.name}
                  defaultValue={fields.description.defaultValue}
                />
                <FieldError>{fields.description.errors?.at(0)}</FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor={fields.author.id}>作成者</FieldLabel>
                <Input
                  id={fields.author.id}
                  name={fields.author.name}
                  defaultValue={fields.author.defaultValue}
                />
                <FieldError>{fields.author.errors?.at(0)}</FieldError>
              </Field>
            </FieldGroup>
          </FieldSet>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button type="reset" variant="ghost" disabled={isPending}>
            Reset
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving..." : "Save"}
          </Button>
        </CardFooter>
      </Card>
    </Form>
  );
}
