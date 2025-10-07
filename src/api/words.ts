"use server";

import { parseSubmission, report } from "@conform-to/react/future";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { microcmsClient } from "@/lib/microcms";
import { createWordSchema, updateWordSchema } from "@/lib/schema/words";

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
  } catch {
    return report(submission, {
      error: {
        formErrors: ["Failed to update word. Please try again."],
      },
    });
  }

  revalidatePath("/");
  revalidatePath(`/${result.data.id}`);
  redirect(`/${result.data.id}`);
}

export const deleteWord = async (wordId: string) => {
  try {
    await microcmsClient.delete({
      endpoint: "words",
      contentId: wordId,
    });

    revalidatePath("/");
    return { status: "success" };
  } catch (error) {
    if (error instanceof Error) {
      return { status: "error", error };
    } else {
      return { status: "error", error: new Error("Unknown error") };
    }
  }
};
