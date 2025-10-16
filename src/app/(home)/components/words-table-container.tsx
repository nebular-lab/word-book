/** biome-ignore-all lint/correctness/noUnusedVariables: <explanation> */
/** biome-ignore-all lint/complexity/noUselessFragments: <explanation> */

//app/(home)/components/words-table-container.tsx
import { listWord } from "@/api/words";
import { nullToUndefined } from "@/lib/nullToUndefined";
import { queryParamsCache } from "@/lib/query-params-cache";

export const WordsTableContainer = async () => {
  // Point: queryParamsCacheからクエリパラメータを取得
  const cachedQueryParams = queryParamsCache.all();
  const queryParams = nullToUndefined(cachedQueryParams);

  const { q, orders, offset } = queryParams;

  // データフェッチ
  const { contents, totalCount } = await listWord({
    q,
    offset,
    orders,
  });

  // 以下省略。取得したデータを表示する。
  return <></>;
};

