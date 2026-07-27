import { ExperienceItem } from "~/types";

export const experience: ExperienceItem[] = [
  {
    id: "xtragrad",
    role: "AI Intern",
    org: "Xtragrad Pvt. Ltd.",
    duration: "2026 — Present",
    type: "internship",
    points: [
      "Working under the AICTE Internship Initiative on CSE-focused product features, from prototyping through code review and documentation, with direct industry mentorship.",
      "Built a CNN-based image classifier (CIFAKE — real vs. AI-generated images) with Grad-CAM interpretability to make model predictions explainable.",
      "Delivered a full methodology write-up and internal project report covering the model pipeline and evaluation results.",
    ],
  },
  {
    id: "gssoc",
    role: "Open-Source Contributor",
    org: "GirlScript Summer of Code (GSSoC) 2026",
    orgUrl: "https://gssoc.girlscript.tech/",
    duration: "Jan 2026 — Present",
    type: "opensource",
    points: [
      "Ranked in the Top 100 globally, contributing backend features in Python and JavaScript across 5+ open-source repositories.",
      "Merged 30+ pull requests reviewed by project maintainers, and triaged community-reported GitHub issues.",
      "Fixed UI bugs and shipped component-level improvements, enhancing interface consistency and usability.",
      "Implemented screen-reader accessibility support, resolved authentication-related issues, and optimized state management within contributed codebases.",
      "Updated contributor documentation to streamline onboarding for new contributors.",
    ],
  },
  {
    id: "cloud-club",
    role: "Core Member",
    org: "Cloud Club, Anurag University",
    duration: "Jul 2024 — Present",
    type: "leadership",
    points: [
      "Active member of the university's cloud computing club, mentoring junior students on cloud fundamentals and project work.",
      "Participated in workshops and technical sessions on cloud technologies and software development.",
    ],
  },
];
