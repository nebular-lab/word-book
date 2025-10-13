"use client";

import type { Route } from "next";
import { usePathname, useSearchParams } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { useNavigationHistoryStore } from "@/stores/navigation-history";

type NavigationHistoryProviderProps = {
  children: ReactNode;
};

export function NavigationHistoryProvider({
  children,
}: NavigationHistoryProviderProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const updatePath = useNavigationHistoryStore((state) => state.updatePath);
  const searchParamsString = searchParams?.toString() ?? "";

  useEffect(() => {
    if (!pathname) {
      return;
    }

    const nextPath = searchParamsString
      ? `${pathname}?${searchParamsString}`
      : pathname;

    console.log("Updating path to:", nextPath);
    // TODO: Type assertion, need to verify if this is safe
    updatePath(nextPath as Route);
  }, [pathname, searchParamsString, updatePath]);

  return <>{children}</>;
}
