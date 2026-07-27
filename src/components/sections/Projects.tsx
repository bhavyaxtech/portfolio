import { projects } from "~/data/projects";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";
import { ProjectCard } from "~/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Six projects, one thread: grounded AI."
          description="Every project here connects retrieval, structured data, or interpretability back to a real, deployed product."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
