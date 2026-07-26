import type { Dictionary, Lang } from "@/types";
import { BloomButton } from "@/components/ui/bloom-button";

type AboutSectionProps = {
  lang: Lang;
  dictionary: Dictionary;
  cvAvailable: boolean;
  portfolioAvailable: boolean;
};

export function AboutSection({
  lang,
  dictionary,
  cvAvailable,
  portfolioAvailable,
}: AboutSectionProps) {
  const languageItems =
    lang === "tr"
      ? [
          { label: "Türkçe", value: "Ana dil" },
          { label: "İngilizce", value: "Profesyonel çalışma yeterliliği" },
          { label: "İtalyanca", value: "Başlangıç / temel seviye" },
        ]
      : [
          { label: "Turkish", value: "Native" },
          { label: "English", value: "Professional working proficiency" },
          { label: "Italian", value: "Beginner / basic proficiency" },
        ];

  return (
    <section
      id="about"
      className="section-anchor section-shell pt-22"
      aria-labelledby="about-heading"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
        <div data-reveal>
          <p className="eyebrow">{dictionary.about.label}</p>
          <h2
            id="about-heading"
            className="mt-4 max-w-3xl text-[clamp(2rem,3.4vw,3.8rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance"
          >
            {dictionary.about.heading}
          </h2>
          <p className="prose-muted mt-5 max-w-2xl">
            {dictionary.about.paragraph}
          </p>
          <p className="prose-muted mt-5 max-w-2xl">
            {dictionary.about.paragraphTwo}
          </p>
        </div>
        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2" data-reveal>
            <div className="soft-panel rounded-[1.6rem] p-5">
              <p className="mono text-[0.68rem] uppercase tracking-[0.2em] text-secondary-accent">
                {dictionary.about.year}
              </p>
              <p className="mt-3 text-lg font-semibold">
                {dictionary.about.education}
              </p>
            </div>
            <div className="soft-panel rounded-[1.6rem] p-5">
              <p className="mono text-[0.68rem] uppercase tracking-[0.2em] text-secondary-accent">
                {dictionary.about.senior}
              </p>
              <p className="mt-3 text-lg font-semibold">
                {dictionary.about.erasmus}
              </p>
            </div>
          </div>

          <div className="soft-panel rounded-[1.7rem] p-5" data-reveal>
            <p className="eyebrow">{dictionary.about.languages}</p>
            <div className="mt-4 grid gap-3">
              {languageItems.map((item) => (
                <div
                  key={item.label}
                  className="language-row flex items-center justify-between rounded-[1.2rem] border border-border px-4 py-4"
                >
                  <span className="language-name text-base font-semibold">
                    {item.label}
                  </span>
                  <span className="language-level mono text-[0.66rem] uppercase tracking-[0.18em] text-secondary-text">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row" data-reveal>
            <BloomButton
              href={
                cvAvailable
                  ? "/documents/hilal-yesim-altunay-cv.pdf"
                  : undefined
              }
              label={dictionary.about.cv}
              meta={cvAvailable ? "pdf" : dictionary.about.comingSoon}
              download={cvAvailable ? "hilal-yesim-altunay-cv.pdf" : false}
              ariaLabel={
                lang === "tr"
                  ? "Hilal Yeşim Altunay CV dosyasını indir"
                  : "Download Hilal Yesim Altunay CV"
              }
              disabled={!cvAvailable}
              cursor="open"
            />
            <BloomButton
              href={
                portfolioAvailable
                  ? "/documents/hilal-yesim-altunay-portfolio.pdf"
                  : undefined
              }
              label={dictionary.about.portfolio}
              meta={portfolioAvailable ? "pdf" : dictionary.about.comingSoon}
              download={
                portfolioAvailable ? "hilal-yesim-altunay-portfolio.pdf" : false
              }
              ariaLabel={
                lang === "tr"
                  ? "Hilal Yeşim Altunay portfolyo dosyasını indir"
                  : "Download Hilal Yesim Altunay portfolio"
              }
              disabled={!portfolioAvailable}
              cursor="open"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
