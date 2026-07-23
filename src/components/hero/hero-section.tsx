import Image from "next/image";
import type { Dictionary, Lang, SocialLink } from "@/types";
import { BloomButton } from "@/components/ui/bloom-button";
import { SignalVisual } from "@/components/ui/signal-visual";

type HeroSectionProps = {
  dictionary: Dictionary;
  lang: Lang;
  portraitAvailable: boolean;
  socials: SocialLink[];
};

export function HeroSection({
  dictionary,
  lang,
  portraitAvailable,
  socials,
}: HeroSectionProps) {
  const github = socials.find((item) => item.key === "github");
  const portraitAlt =
    lang === "tr"
      ? "Hilal Yeşim Altunay profil fotoğrafı"
      : "Portrait of Hilal Yeşim Altunay";

  return (
    <section
      className="section-shell section-anchor relative flex min-h-[min(88svh,840px)] items-center pt-28 pb-10"
      id="top"
      data-reveal
    >
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.72fr]">
        <div className="max-w-4xl">
          <p className="eyebrow">{dictionary.hero.label}</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(3rem,5vw,5.7rem)] leading-[0.94] font-semibold tracking-[-0.05em] text-balance">
            {dictionary.hero.name}
          </h1>
          <p className="mt-7 max-w-2xl text-[clamp(1rem,1.25vw,1.35rem)] leading-[1.55] font-medium text-primary-text">
            {dictionary.hero.statement}
          </p>
          <p className="mt-3 max-w-2xl text-[clamp(1rem,1.25vw,1.35rem)] leading-[1.55] text-secondary-text">
            {dictionary.hero.paragraph}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <BloomButton
              href="#work"
              label={dictionary.hero.primaryCta}
              meta={lang === "tr" ? "featured sequence" : "featured sequence"}
              variant="light"
              cursor="view"
            />
            <BloomButton
              href={github?.href}
              label={dictionary.hero.secondaryCta}
              meta={github?.meta[lang]}
              variant="outline"
              cursor="open"
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-[260px] sm:max-w-[290px] lg:max-w-[340px] lg:self-start">
          <div className="soft-panel overflow-hidden rounded-[1.6rem] p-3">
            <div className="hero-portrait relative aspect-[4/5] rounded-[1.2rem] border border-white/8 bg-background-soft">
              {portraitAvailable ? (
                <>
                  <Image
                    src="/images/profile_photo.jpeg"
                    alt={portraitAlt}
                    fill
                    className="object-cover object-center"
                    priority
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,9,0.08),rgba(7,7,9,0.32))]" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-primary-accent/55 to-transparent" />
                </>
              ) : (
                <SignalVisual
                  kind="portrait"
                  className="absolute inset-0 h-full w-full"
                  label={dictionary.hero.portraitLabel}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
