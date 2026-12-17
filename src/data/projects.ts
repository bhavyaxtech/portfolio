import { ProjectItem } from "~/types";

export const projects: ProjectItem[] = [
  {
    id: "piecesaathi",
    title: "PieceSaathi",
    description:
      "An offline, voice-first work register for piece-rate workers to record assignments, handovers, deductions, and payments in Hindi or Telugu.",
    image: "/images/projects/piecesaathi.png",
    stack: ["Python", "FastAPI", "React", "TypeScript", "SQLite", "Docker"],
    liveUrl: "https://piecesaathi.3-106-106-28.sslip.io/",
    repoUrl: "https://github.com/bhavyaxtech/PieceSaathi",
    features: [
      "Workers can speak a work entry and hear it read back before confirming it.",
      "An append-only SQLite history records corrections and preserves earlier entries.",
    ],
    challenges: [
      "Handling stale and duplicate confirmations so an accidental repeat does not create a second entry.",
    ],
    results: [
      "Extended the voice ledger into a work register that tracks payments and outstanding balances.",
    ],
  },
  {
    id: "intelli-credit",
    title: "Intelli Credit",
    description:
      "A RAG-based corporate credit appraisal engine for Indian lending workflows — it extracts structured data from financial documents via OCR and grounds LLM responses in that retrieved context.",
    image: "/images/projects/intelli-credit.webp",
    stack: ["Python", "FastAPI", "React.js", "PostgreSQL", "OCR", "LLMs"],
    liveUrl: "https://intelli-credit-kappa.vercel.app/",
    repoUrl: "https://github.com/bhavyaxtech/Intelli-Credit",
    features: [
      "OCR ingestion pipeline that pulls structured fields out of scanned financial documents",
      "RAG layer that grounds LLM responses in retrieved document context to reduce hallucination",
      "React dashboard for real-time risk-score visualization with structured audit trails for loan officers",
      "Parallelized OCR pipeline paired with optimized PostgreSQL schemas for faster processing",
    ],
    challenges: [
      "Keeping LLM-generated credit assessments grounded in the source documents rather than the model's own assumptions",
      "Handling inconsistent formatting across scanned financial statements without losing structured data",
      "Designing a PostgreSQL schema that could serve both fast structured queries and audit-trail history",
    ],
    results: [
      "Cut manual review effort by roughly 50% for loan officers",
      "Sped up document processing by roughly 40% through parallelized OCR and schema optimization",
    ],
  },
  {
    id: "deepread",
    title: "DeepRead",
    description:
      "An AI system that turns machine learning research papers into implementation-ready technical briefings, backed by a tool-calling Q&A agent for follow-up questions.",
    image: "/images/projects/deepread.webp",
    stack: ["FastAPI", "Gemini", "LangChain", "Next.js", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://deep-read-seven.vercel.app/",
    repoUrl: "https://github.com/bhavyaxtech/DeepRead",
    features: [
      "Automated pipeline that condenses dense ML papers into structured, implementation-ready briefings",
      "Tool-calling Q&A agent for asking follow-up questions grounded in the source paper",
      "Gemini + LangChain orchestration for summarization and retrieval",
      "Next.js and Tailwind front end for a clean reading experience",
    ],
    challenges: [
      "Summarizing technical papers without dropping the implementation details engineers actually need",
      "Keeping the Q&A agent's tool calls grounded in the correct paper section rather than general knowledge",
    ],
    results: [
      "Turns a full research paper into an implementation-ready briefing in a single pass",
    ],
  },
  {
    id: "smart-health-advisor",
    title: "Smart Health Advisor AI",
    description:
      "An NLP-driven symptom-analysis system that gives AI-generated wellness recommendations, built on a FastAPI backend with a multi-collection MongoDB schema.",
    image: "/images/projects/smart-health-advisor.webp",
    stack: ["Python", "NLP", "FastAPI", "React.js", "MongoDB"],
    liveUrl: "https://smart-health-advisor-ai-for-healthc.vercel.app/",
    repoUrl: "https://github.com/bhavyaxtech/Smart-Health-Advisor-AI-for-Healthcare",
    features: [
      "NLP pipeline that analyzes free-text symptom descriptions and maps them to wellness recommendations",
      "Async FastAPI design with tokenization caching to keep response times low",
      "Multi-collection MongoDB schema enabling personalized recommendations across sessions",
      "React front end for a conversational, patient-friendly interface",
    ],
    challenges: [
      "Extracting reliable signal from unstructured, informally worded symptom descriptions",
      "Designing a MongoDB schema that could carry context across multiple sessions per user",
    ],
    results: [
      "Improved recommendation accuracy by roughly 35% over the baseline approach",
      "Reduced query latency by roughly 40% through tokenization caching and async design",
    ],
  },
  {
    id: "anon-chat",
    title: "Anonymous Chat Platform",
    description:
      "A real-time, event-driven chat application with persistent WebSocket connections and room-based anonymous session isolation.",
    image: "/images/projects/anon-chat.webp",
    stack: ["Node.js", "Express.js", "WebSockets", "React.js"],
    liveUrl: "https://anon-chat2.vercel.app/",
    repoUrl: "https://github.com/bhavyaxtech/anon-chat",
    features: [
      "Real-time, event-driven messaging over persistent WebSocket connections",
      "Room-based anonymous session isolation using unique tokens per room",
      "Stateless session design to keep the backend lightweight under concurrent load",
    ],
    challenges: [
      "Preventing cross-room message leakage while keeping sessions fully anonymous",
      "Scaling concurrent WebSocket connections without a persistent user data layer",
    ],
    results: [
      "Cut message routing latency by roughly 50%",
      "Scaled concurrent connections by roughly 40% through stateless session design and memory optimization",
    ],
  },
  {
    id: "cifake",
    title: "CIFAKE — Real vs. AI-Generated Image Detection",
    description:
      "A CNN-based image classifier that distinguishes real photographs from AI-generated images, with Grad-CAM interpretability so predictions can be visually explained.",
    image: "/images/projects/cifake-homepage.png",
    stack: ["Python", "TensorFlow", "PyTorch", "CNN", "OpenCV", "Deep Learning"],
    liveUrl: "https://cifake-image-detection-production.up.railway.app",
    repoUrl: "https://github.com/bhavyaxtech/CIFAKE",
    features: [
      "CNN trained on the CIFAKE dataset to classify real vs. AI-generated images",
      "Grad-CAM interpretability layer that highlights the image regions driving each prediction",
      "Deployed as a live inference demo",
    ],
    challenges: [
      "Making a black-box CNN's predictions explainable enough to trust in a detection context",
      "Generalizing across the visual artifacts of different image-generation methods",
    ],
    results: [
      "Shipped as a working, deployed classifier with visual explainability built in",
    ],
  },
  {
    id: "mrag",
    title: "M-RAG — Multimodal RAG for Technical Documents",
    description:
      "B.Tech major project (five-student team): a multimodal retrieval-augmented generation system for understanding technical documents that mix text, tables, and figures.",
    stack: ["Python", "RAG", "Multimodal Retrieval", "LangChain", "FastAPI"],
    status: "Academic research project — IEEE-format paper in progress",
    note: "Guided by Dr. B. Srinivasulu, Dept. of CSE, Anurag University",
    features: [
      "Multimodal retrieval pipeline handling text, tables, and figures from technical documents together",
      "RAG architecture designed for grounded question-answering over long technical documents",
      "Literature survey and comparative analysis across 10 referenced papers",
    ],
    challenges: [
      "Aligning retrieval across mixed modalities (text, tables, figures) inside a single document",
      "Keeping generation grounded across long, technically dense source material",
    ],
    results: [
      "Consolidated the literature survey to 10 core references with a comparison table, feeding directly into the IEEE-format manuscript",
    ],
  },
];
