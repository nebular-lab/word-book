"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function BackToHomeButton() {
  const router = useRouter();

  const handleClick = () => {
    console.log(window.history);
    console.log(document.referrer)
    // if (window.history.length > 1) {
    //   router.back();
    //   return;
    // }

    // router.push("/");
  };

  return (
    <Button type="button" variant="ghost" onClick={handleClick}>
      <ArrowLeft className="size-4" />
      一覧に戻る
    </Button>
  );
}
