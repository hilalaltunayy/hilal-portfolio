import { ArrowUpRight } from "lucide-react";
import type { Dictionary, Lang, SocialLink } from "@/types";
import { MagneticLink } from "@/components/ui/magnetic-link";

type ClosingSectionProps = {
  lang: Lang;
  dictionary: Dictionary;
  socials: SocialLink[];
};

export function ClosingSection({
  lang,
  dictionary,
  socials,
}: ClosingSectionProps) {
  return (
    <section
      id="contact"
      className="section-anchor section-shell pt-16 pb-18"
      aria-labelledby="contact-label"
    >
      <div
        className="soft-panel contact-panel rounded-[2rem] px-5 py-6 sm:px-7 sm:py-7"
        data-reveal
      >
        <p id="contact-label" className="eyebrow">
          {dictionary.sections.contact}
        </p>

        <div className="contact-card-list mt-5 grid gap-4 md:grid-cols-3">
          {socials.map((item) => (
            <MagneticLink
              key={item.key}
              href={item.href}
              meta={item.meta[lang]}
              ariaLabel={
                item.key === "email"
                  ? `${dictionary.closing.email}: ${item.meta[lang]}`
                  : `${item.label}: ${item.meta[lang]}`
              }
              className="contact-card w-full rounded-[1.4rem] border border-border px-5 py-4 text-sm font-semibold text-primary-text transition hover:bg-white/[0.04]"
            >
              <span className="flex w-full min-w-0 items-center justify-between gap-4">
                <span className="contact-link-label">
                  {item.key === "email" ? dictionary.closing.email : item.label}
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-secondary-accent"
                />
              </span>
            </MagneticLink>
          ))}
        </div>
      </div>
    </section>
  );
}
