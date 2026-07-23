import type { Metadata } from "next";
import type { Lang } from "@/types";
import { siteConfig } from "@/lib/site";

export function buildLocaleMetadata(
  lang: Lang,
  title: string,
  description: string,
): Metadata {
  const canonical = `${siteConfig.siteUrl}/${lang}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        tr: `${siteConfig.siteUrl}/tr`,
        en: `${siteConfig.siteUrl}/en`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.siteName,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: "profile",
    },
  };
}
