import { skills } from "~/data/skills";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Skills"
          title="The stack behind the projects."
          description="Grouped the way I actually reach for them - languages first, then CSE fundamentals, then the full-stack layer around it."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.05}>
              <div className="glass-panel h-full rounded-xl2 p-6">
                <p className="eyebrow mb-4">{category.label}</p>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-ink-300 transition-colors hover:border-accent-purple/40 hover:text-ink-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
