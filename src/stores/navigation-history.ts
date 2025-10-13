"use client";

import type { Route } from "next";
import { create } from "zustand";

type NavigationHistoryState = {
  previousPath: Route | null;
  currentPath: Route | null;
  updatePath: (path: Route) => void;
};

export const useNavigationHistoryStore = create<NavigationHistoryState>()(
  (set, get) => ({
    previousPath: null,
    currentPath: null,
    updatePath: (currentPath) => {
      const { currentPath: prevPath } = get();
      set({
        previousPath: prevPath,
        currentPath,
      });
    },
  }),
);
