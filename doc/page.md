# 英単語帳アプリ

## データソース

- サービス: microCMS
- エンドポイント: `https://9gpsl13tqx.microcms.io/api/v1/words`
- 認証: `X-MICROCMS-API-KEY` ヘッダーを付与

```bash
curl "https://9gpsl13tqx.microcms.io/api/v1/words" \
  -H "X-MICROCMS-API-KEY: RBbjyG73v5iHPoqIad6zePPVBhcDF1EzoYR2"
```

## 画面一覧

- 一覧ページ `/`
- 作成ページ `/create`
- 編集ページ `/[id]`

### 一覧ページ `/`

- 画面構成
  - 作成ボタン
  - 英単語一覧 (カード or テーブル想定)
  - 各行に編集ボタン・削除ボタン
- 表示項目: `title`, `description`, `author`, `imageUrl`
- 操作
  - 作成ボタン: 作成ページへ遷移
  - 編集ボタン: 対応する編集ページへ遷移
  - 削除ボタン: 確認モーダル表示後に削除実行
- 検索・並び替え

  - 検索対象: `title`, `description`, `author` (部分一致)
  - 並び替え: `title`, `description`, `author` に対して `asc` / `desc`
  - クエリパラメータとして、`q`,`orders`,`offset`を使う。
  - 検索実行時は、`q`を変更する。`orders`は保持され、`offset`は undefined とする。
    - `q`に空文字が指定されたときは、`q=`とはしない。
  - ソートの変更時は、`orders`を変更する。`q`と`offset`は保持される。
    - `orders`が指定されていないときは、`orders=`とはしない。
  - ページの切替時は、`offset`を変更する。`q`と`orders`は保持される。
    - `offset`が 0 のときには、`offset=0`とはしない。

- ページネーション: 25 件ずつ表示

## 汎用的なコンポーネントとロジック

- src/components/data-table
  - index.tsx (テーブル表示に専念)
    - TanStack Table でセル描画・列レイアウトのみを担う。ソート・フィルタ・ページネーションなどの状態管理機能は使用しない。
    - カラム定義には `meta.sortable?: OrderField` を設定できるようにし、ヘッダー側はこのメタ情報を読むだけとし、URL 生成などのビジネスロジックは持たない。
  - pagination-controller.tsx (表示のみ)
    - ページ番号や省略記号 (`ellipsis`) の描画に専念し、クリック時にクエリパラメータの `offset` を更新するリンクを生成する。
  - query-param.ts
    - クエリパラメータから `q`, `orders`, `offset` を手動で検証し、クライアント側でも同じ定義を再利用する。
      - `q` は空文字を `undefined` として扱う。
      - `orders` は `allowedOrderFields` で渡されたフィールド名のみ有効。
      - `offset` は 25 の倍数（非負整数）のみ許容。
    - `buildPaginationPages(offset, totalCount)` でページ配列を生成する。
      - ページ配列は `{ kind: "page" | "ellipsis"; label: string; offset: number; isCurrent: boolean }` の discriminated union とし、`"skip"` のような生文字列は返さない。
  - src/app/page.tsx
  - `parseQueryParams` の結果を受け取り、必要に応じて補正したうえでデータ取得を行う。
  - クライアント側の検索・ソート・ページネーションは `next/navigation` の `useSearchParams` と `URLSearchParams` で URL と同期する。
- src/app/components/word-table.tsx
  - カラム定義で `meta.sortable` を設定し、`data-table/index.tsx` に渡す。
  - ページネーションコントローラには `buildPaginationPages` の結果を渡し、描画だけを行わせる。
  - 検索・ソートのトリガーは `useSearchParams` と `URLSearchParams` で URL を書き換える。

### 作成ページ `/create`

- 入力項目: `title`, `description`, `author`
- 項目仕様: `doc/api-words.json` を参照
- バリデーション: `title` にパターン制約あり
- 作成成功後: 作成したコンテンツの編集ページへ遷移

### 編集ページ `/[id]`

- 入力項目: `title`, `description`, `author`
- 項目仕様: `doc/api-words.json` を参照
- バリデーション: `title` にパターン制約あり
- 更新成功後: トーストで「コンテンツを編集しました」を表示し、画面遷移なし
