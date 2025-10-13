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
import { Spinner } from "@/components/ui/spinner";
import { createWordSchema } from "@/lib/schema/words";

export function CreateWordForm() {
  const [lastResult, action, isPending] = useActionState(createWord, null);
  const { form, fields } = useForm({
    lastResult,
    shouldRevalidate: "onInput",
    schema: createWordSchema,
  });

  const textFields = [
    { field: fields.title, label: "英語" },
    { field: fields.description, label: "日本語" },
    { field: fields.author, label: "作成者" },
  ];

  return (
    <Form {...form.props} action={action}>
      <Card>
        <CardHeader>
          <CardTitle>編集</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldGroup>
              {textFields.map(({ field, label }) => (
                <Field key={field.name}>
                  <FieldLabel htmlFor={field.id}>{label}</FieldLabel>
                  <Input
                    id={field.id}
                    name={field.name}
                    defaultValue={field.defaultValue}
                  />
                  <FieldError>{field.errors?.at(0)}</FieldError>
                </Field>
              ))}
            </FieldGroup>
          </FieldSet>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button type="submit" disabled={isPending}>
            {isPending ? <Spinner /> : "作成"}
          </Button>
        </CardFooter>
      </Card>
    </Form>
  );
}
