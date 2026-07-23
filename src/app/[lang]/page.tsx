import { AdaptiveField } from "@/components/ui/adaptive-field";
import { PageEffects } from "@/components/ui/page-effects";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Navigation } from "@/components/layout/navigation";
import { HeroSection } from "@/components/hero/hero-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { CapabilitiesSection } from "@/components/capabilities/capabilities-section";
import { AboutSection } from "@/components/about/about-section";
import { ClosingSection } from "@/components/contact/closing-section";
import { getDictionary } from "@/dictionaries";
import { capabilityClusters, capabilityNodes } from "@/data/capabilities";
import { experienceItems } from "@/data/experience";
import { projects } from "@/data/projects";
import { socialLinks } from "@/data/social-links";
import { hasPublicAsset } from "@/lib/assets";
import { siteConfig } from "@/lib/site";
import type { Lang } from "@/types";

const validLangs: Lang[] = ["tr", "en"];

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = validLangs.includes(lang as Lang) ? (lang as Lang) : "tr";
  const dictionary = getDictionary(safeLang);

  const portraitAvailable = hasPublicAsset("/images/profile_photo.jpeg");
  const cvAvailable = hasPublicAsset("/documents/hilal-yesim-altunay-cv.pdf");
  const portfolioAvailable = hasPublicAsset(
    "/documents/hilal-yesim-altunay-portfolio.pdf",
  );

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hilal Yeşim Altunay",
    jobTitle: safeLang === "tr" ? "Bilgisayar Mühendisi" : "Computer Engineer",
    description: dictionary.meta.description,
    url: `${siteConfig.siteUrl}/${safeLang}`,
    sameAs: socialLinks
      .filter((item) => item.href.startsWith("http"))
      .map((item) => item.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PageEffects />
      <CustomCursor />
      <div className="noise-overlay" aria-hidden="true" />
      <main className="relative">
        <AdaptiveField />
        <Navigation
          lang={safeLang}
          dictionary={dictionary}
          socials={socialLinks}
        />
        <HeroSection
          dictionary={dictionary}
          lang={safeLang}
          portraitAvailable={portraitAvailable}
          socials={socialLinks}
        />
        <ProjectsSection
          lang={safeLang}
          dictionary={dictionary}
          projects={projects}
        />
        <ExperienceSection
          lang={safeLang}
          dictionary={dictionary}
          items={experienceItems}
        />
        <CapabilitiesSection
          lang={safeLang}
          dictionary={dictionary}
          clusters={capabilityClusters}
          nodes={capabilityNodes}
        />
        <AboutSection
          lang={safeLang}
          dictionary={dictionary}
          cvAvailable={cvAvailable}
          portfolioAvailable={portfolioAvailable}
        />
        <ClosingSection
          lang={safeLang}
          dictionary={dictionary}
          socials={socialLinks}
        />
      </main>
    </>
  );
}
