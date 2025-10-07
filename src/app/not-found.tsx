import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Not Found</h2>
      <p>お探しのページが見つかりませんでした。</p>
      <Link href="/">ホームに戻る</Link>
    </div>
  );
}
