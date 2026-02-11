"use client";

import { ConfirmOptions } from "@/providers/ConfirmProvider";
import { createContext } from "react";

type ConfirmContextType = {
  confirm: (opts: ConfirmOptions) => Promise<boolean>;
};

export const ConfirmContext = createContext<ConfirmContextType | null>(null);
