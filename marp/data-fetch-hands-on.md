---
marp: true
theme: default
paginate: true
style: |
  img[alt~="center"] {
    display: block;
    margin: 0 auto;
  }
---

# データフェッチハンズオン [Next.js App Router]

2025/10/17 平野大介

---

# Next.js App Router

- React Server Component や Server Action といった機能をサポート

- データフェッチはサーバーコンポーネントで行い、4 層のキャッシュを使ってパフォーマンス向上

- データの更新は Server Action を使う

基本的には、TanStack Query や SWR といったサーバー状態管理のためのライブラリや、tRPC といったサーバーの関数の実行のためのライブラリは不要

---

# 作ったもの

- 一覧画面 (検索,ソート,ページネーション)
- 作成画面
- 編集画面

---

# 一覧画面
