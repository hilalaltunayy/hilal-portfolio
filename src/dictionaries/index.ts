import { enDictionary } from "@/dictionaries/en";
import { trDictionary } from "@/dictionaries/tr";
import type { Dictionary, Lang } from "@/types";

export const dictionaries: Record<Lang, Dictionary> = {
  tr: trDictionary,
  en: enDictionary,
};

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang] ?? trDictionary;
}
