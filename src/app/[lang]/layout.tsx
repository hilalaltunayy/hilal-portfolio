import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/dictionaries";
import { buildLocaleMetadata } from "@/lib/seo";
import type { Lang } from "@/types";
import { LanguageDocument } from "@/components/ui/language-document";

const validLangs: Lang[] = ["tr", "en"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!validLangs.includes(lang as Lang)) {
    return {};
  }

  const dictionary = getDictionary(lang as Lang);
  return buildLocaleMetadata(
    lang as Lang,
    dictionary.meta.title,
    dictionary.meta.description,
  );
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;

  if (!validLangs.includes(lang as Lang)) {
    notFound();
  }

  return (
    <>
      <LanguageDocument lang={lang as Lang} />
      {children}
    </>
  );
}
