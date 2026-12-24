"use client";

import { createContext, useContext, type ReactNode } from "react";
import { uiEn, type Ui } from "@/content/ui";

// The current language's labels and messages, for components that run in
// the browser. Set once per page in RootShell.
const UiContext = createContext<Ui>(uiEn);

export function UiProvider({ ui, children }: { ui: Ui; children: ReactNode }) {
  return <UiContext.Provider value={ui}>{children}</UiContext.Provider>;
}

export const useUi = () => useContext(UiContext);
