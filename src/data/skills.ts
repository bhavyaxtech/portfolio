import { SkillCategory } from "~/types";

export const skills: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "C"],
  },
  {
    id: "ai-ml",
    label: "AI / ML & GenAI",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "LLMs",
      "RAG",
      "NLP",
      "OCR",
      "LangChain",
      "Prompt Engineering",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets"],
  },
  {
    id: "databases",
    label: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Firebase"],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    skills: ["Azure", "Google Cloud (ML/AI)", "Docker", "Git", "GitHub", "Linux"],
  },
  {
    id: "tools",
    label: "Tools",
    skills: ["VS Code", "Vercel", "Railway"],
  },
  {
    id: "soft-skills",
    label: "Soft Skills",
    skills: [
      "Problem Solving",
      "Mentoring",
      "Team Collaboration",
      "Discipline & Focus",
      "Communication",
    ],
  },
];
