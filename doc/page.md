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
  - 検索実行時は常に 1 ページ目を表示
- ページネーション: 25 件ずつ表示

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
