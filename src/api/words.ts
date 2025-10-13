"use server";

import { parseSubmission, report } from "@conform-to/react/future";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { microcmsClient } from "@/lib/microcms";
import { PAGE_SIZE } from "@/lib/pagination";
import {
  createWordSchema,
  updateWordSchema,
  type Word,
} from "@/lib/schema/words";

export async function getWord(id: string) {
  try {
    const word = await microcmsClient.get<Word>({
      endpoint: "words",
      contentId: id,
    });

    return word;
  } catch (error) {
    console.error(`Failed to fetch word ${id}`, error);
    return null;
  }
}

export async function listWord(queries: {
  q?: string;
  offset?: number;
  orders?: string;
}) {
  return microcmsClient.getList<Word>({
    endpoint: "words",
    queries: {
      limit: PAGE_SIZE,
      ...queries,
    },
  });
}

export async function createWord(_: unknown, formData: FormData) {
  const submission = parseSubmission(formData);

  const result = createWordSchema.safeParse(submission.payload);
  if (!result.success) {
    return report(submission, {
      error: {
        issues: result.error.issues,
      },
    });
  }

  try {
    await microcmsClient.create({
      endpoint: "words",
      content: result.data,
    });
  } catch {
    return report(submission, {
      error: {
        formErrors: ["Failed to update word. Please try again."],
      },
    });
  }
  revalidatePath("/");
  redirect("/");
}

export async function updateWord(_: unknown, formData: FormData) {
  const submission = parseSubmission(formData);

  const result = updateWordSchema.safeParse(submission.payload);
  if (!result.success) {
    return report(submission, {
      error: {
        issues: result.error.issues,
      },
    });
  }

  try {
    await microcmsClient.update({
      endpoint: "words",
      contentId: result.data.id,
      content: result.data,
    });
  } catch (error) {
    console.error(error);
    return report(submission, {
      error: {
        formErrors: ["予期せぬ理由で更新に失敗しました。"],
      },
    });
  }

  revalidatePath("/");
  revalidatePath(`/${result.data.id}`);
}

export const deleteWord = async (id: string) => {
  try {
    await microcmsClient.delete({
      endpoint: "words",
      contentId: id,
    });
  } catch (error) {
    if (error instanceof Error) {
      return { status: "error", error };
    } else {
      return { status: "error", error: new Error("Unknown error") };
    }
  }
  revalidatePath("/");
  revalidatePath(`/${id}`);
  return { status: "success" };
};
