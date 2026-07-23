import type { SocialLink } from "@/types";
import { siteConfig } from "@/lib/site";

export const socialLinks: SocialLink[] = [
  {
    key: "github",
    label: "GitHub",
    href: "https://github.com/hilalaltunayy",
    meta: {
      tr: "@hilalaltunayy",
      en: "@hilalaltunayy",
    },
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hilalyesimaltunay",
    meta: {
      tr: "Hilal Yeşim Altunay",
      en: "Hilal Yeşim Altunay",
    },
  },
  {
    key: "email",
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    meta: {
      tr: "altunayhilal14@gmail.com",
      en: "altunayhilal14@gmail.com",
    },
  },
];
