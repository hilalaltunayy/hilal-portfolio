"use client";

import { useEffect } from "react";
import type { Lang } from "@/types";

export function LanguageDocument({ lang }: { lang: Lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
