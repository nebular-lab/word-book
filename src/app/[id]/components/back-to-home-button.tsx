"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useNavigationHistoryStore } from "@/stores/navigation-history";

export function BackToHomeButton() {
  const router = useRouter();
  const previousPath = useNavigationHistoryStore(
    (state) => state.previousPath,
  );

  const handleClick = () => {
    if (previousPath) {
      router.push(previousPath);
      return;
    }

    router.push("/");
  };

  return (
    <Button type="button" variant="ghost" onClick={handleClick}>
      <ArrowLeft className="size-4" />
      一覧に戻る
    </Button>
  );
}
