export type SocialLinks = {
  github: string;
  linkedin: string;
  twitter: string;
  email: string;
};

export type Profile = {
  name: string;
  shortName: string;
  roles: string[];
  location: string;
  tagline: string;
  summary: string[];
  openTo: string;
  social: SocialLinks;
};

export type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  orgUrl?: string;
  duration: string;
  type: "internship" | "opensource" | "leadership";
  points: string[];
};

export type EducationItem = {
  id: string;
  institution: string;
  website?: string;
  degree: string;
  detail: string;
  duration: string;
};

export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  image?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  status?: string;
  note?: string;
  features: string[];
  challenges: string[];
  results: string[];
};

export type SkillCategory = {
  id: string;
  label: string;
  skills: string[];
};

export type AchievementItem = {
  id: string;
  title: string;
  description: string;
  category: "hackathon" | "coding" | "opensource" | "academic" | "sport";
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  description: string;
};

export type RepoItem = {
  name: string;
  description: string;
  url: string;
  language: string;
};
