"use client";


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

import Form from "next/form";


import { useActionState } from "react";
import { createWord } from "@/api/words"; // Point: サーバーアクション
import { useForm } from "@conform-to/react/future";
import { createWordSchema } from "@/lib/schema/words";

export function CreateWordForm() {
  // Point: useActionStateを使うことで、サーバーアクションの状態を取得できる。
  //   lastResult サーバーアクションの戻り値。失敗時はエラー情報を返すようにしている。
  //   isPending サーバーアクションが実行中かどうか。
  const [lastResult, action, isPending] = useActionState(createWord, null);

  // Point: ConformライブラリのuseFormを使うことで、サーバーアクションの結果をフォームに反映するのが簡単になる。
  // react-hook-formにはこのような機能はない。
  const { form, fields } = useForm({
    lastResult,
    shouldRevalidate: "onInput",
    // Point: クライアントでバリデーションを行える。
    schema: createWordSchema,
  });

  // 以下省略
  return <></>;
}
