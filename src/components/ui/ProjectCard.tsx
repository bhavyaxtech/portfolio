import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Github, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";
import { ProjectItem } from "~/types";
import { Badge } from "~/components/ui/Badge";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);
  const image = project.image ? (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      loading="lazy"
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-accent-gradient-soft">
      <span className="font-display text-2xl font-semibold text-ink-300">
        {project.title
          .split(" ")
          .map((w) => w[0])
          .slice(0, 2)
          .join("")}
      </span>
    </div>
  );

  return (
    <div className="glass-panel group flex h-full flex-col overflow-hidden rounded-xl2">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.06] bg-bg-panel">
        {project.id === "cifake" && project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} live demo`}
            className="block h-full w-full"
          >
            {image}
          </a>
        ) : (
          image
        )}
        {project.status && (
          <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-bg/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-300 backdrop-blur">
            {project.status}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-ink-100">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-purple"
            >
              Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-300 hover:text-ink-100"
            >
              <Github className="h-3.5 w-3.5" /> Source
            </a>
          )}
        </div>

        {project.note && <p className="mt-4 text-xs italic text-ink-700">{project.note}</p>}

        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink-500 hover:text-ink-100"
        >
          {expanded ? "Hide details" : "Features, challenges & results"}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-4 border-t border-white/[0.06] pt-4">
                <DetailBlock icon={CheckCircle2} label="Key features" items={project.features} tone="text-accent-blue" />
                <DetailBlock icon={AlertTriangle} label="Challenges" items={project.challenges} tone="text-amber-400/90" />
                <DetailBlock icon={TrendingUp} label="Results" items={project.results} tone="text-emerald-400/90" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DetailBlock({
  icon: Icon,
  label,
  items,
  tone,
}: {
  icon: typeof CheckCircle2;
  label: string;
  items: string[];
  tone: string;
}) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-ink-500">
        <Icon className={`h-3.5 w-3.5 ${tone}`} /> {label}
      </p>
      <ul className="space-y-1.5">
        {items.map((item, idx) => (
          <li key={idx} className="text-sm leading-relaxed text-ink-500">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
