"use client";

import { Trash } from "lucide-react";
import { useActionState } from "react";
import { deleteWord } from "@/api/words";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type Props = {
  wordId: string;
};

export const DeleteWordButton = ({ wordId }: Props) => {
  const deleteWordWithId = deleteWord.bind(null, wordId);
  const [_, action, pending] = useActionState(deleteWordWithId, null);

  return (
    <form action={action} onSubmit={handleSubmit}>
      <Button variant="outline" size="icon" disabled={pending}>
        {pending ? <Spinner /> : <Trash className="text-destructive" />}
      </Button>
    </form>
  );
};

const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  const shouldDelete = confirm("本当に削除しますか？");
  if (!shouldDelete) {
    event.preventDefault();
  }
};
