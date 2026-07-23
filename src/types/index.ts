export type Lang = "tr" | "en";

export type Dictionary = typeof import("@/dictionaries/tr").trDictionary;

export type LocalizedText = Record<Lang, string>;

export type SocialLink = {
  key: "github" | "linkedin" | "email";
  label: string;
  href: string;
  placeholder?: boolean;
  meta: LocalizedText;
};

export type Project = {
  slug: string;
  featured: boolean;
  index: string;
  title: string | LocalizedText;
  shortSummary: LocalizedText;
  description: LocalizedText;
  yearOrStatus: LocalizedText;
  area: LocalizedText;
  status: LocalizedText;
  problem: LocalizedText;
  objective?: LocalizedText;
  vehicleProfile?: LocalizedText;
  routeLogic?: LocalizedText;
  preferenceFilters?: LocalizedText;
  stationAvailability?: LocalizedText;
  aiDirection?: LocalizedText;
  contribution: LocalizedText;
  engineeringDecisions?: LocalizedText;
  technologies: string[];
  tools: string[];
  recognition?: LocalizedText;
  githubUrl?: string;
  caseStudyUrl?: string;
  visualKind: string;
};

export type ExperienceItem = {
  company: string;
  companyUrl: string;
  area: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  bullets: LocalizedText[];
  technologies: string[];
};

export type CapabilityCluster = {
  id: string;
  label: LocalizedText;
  related: string[];
  icon:
    | "brain"
    | "orbit"
    | "scan"
    | "factory"
    | "code"
    | "database"
    | "eye"
    | "cube";
};

export type CapabilityNode = {
  id: string;
  label: LocalizedText;
  category: string;
};
