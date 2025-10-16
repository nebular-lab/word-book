"use server";

import { parseSubmission, report } from "@conform-to/react/future";
import { revalidatePath, unstable_cache } from "next/cache";
import { redirect } from "next/navigation";
import { microcmsClient } from "@/lib/microcms";
import { PAGE_SIZE } from "@/lib/pagination";
import {
  createWordSchema,
  updateWordSchema,
  type Word,
} from "@/lib/schema/words";
import { sleep } from "@/lib/sleep";

export async function getWord(id: string) {
  // await sleep(2000);
  try {
    const word = await microcmsClient.get<Word>({
      endpoint: "words",
      contentId: id,
      customRequestInit: {
        // Point: fetchAPIのキャッシュオプションを指定する
        cache: "force-cache",
      },
    });

    return word;
  } catch (error) {
    console.error(`Failed to fetch word ${id}`, error);
    return null;
  }
}

// src/api/words.ts

export async function uncachedListWord(queries: {
  q?: string;
  offset?: number;
  orders?: string;
}) {
  await sleep(2000);
  return microcmsClient.getList<Word>({
    endpoint: "words",
    queries: {
      limit: PAGE_SIZE,
      ...queries,
    },
  });
}

// Point: fetchAPIを使わない場合は、unstable_cacheを使ってキャッシュする。
// Memo: 将来的に、"use cache"ディレクティブに置き換えられる予定。
export const listWord = unstable_cache(uncachedListWord);

export async function createWord(_: unknown, formData: FormData) {
  // フォームデータをバリデーションして、エラーであればエラー内容をreturnする。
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
  } catch (error) {
    // Point: エラーをthrowせずに、エラー内容をreturnする。
    // サーバーアクション内でthrowされると、ErrorBoundaryが表示されてしまう。
    // フォームを表示したままエラーメッセージを表示するためには、エラー内容を戻り値として返す必要がある。
    if (
      error instanceof Error &&
      error.message.includes("Please input unique value on 'title' field.")
    ) {
      return report(submission, {
        error: {
          // Point: "title"のバリデーションエラーとしてフロントに返すことができる。
          fieldErrors: { title: ["すでに同じ英語が登録されています。"] },
        },
      });
    }
    return report(submission, {
      error: {
        formErrors: [
          "予期せぬ理由で作成に失敗しました。もう一度お試しください。",
        ],
      },
    });
  }

  // Point: 一覧ページのキャッシュを削除する。
  revalidatePath("/");

  // 一覧ページにリダイレクト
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
    await sleep(2000);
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
    await sleep(2000);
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
