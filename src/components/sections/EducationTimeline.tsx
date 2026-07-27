import { education } from "~/data/education";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";

export function EducationTimeline() {
  return (
    <section id="education" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading eyebrow="Education" title="The path here." />

        <div className="grid gap-5 md:grid-cols-3">
          {education.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <div className="glass-panel h-full rounded-xl2 p-6">
                <p className="font-mono text-xs text-accent-purple">{item.duration}</p>
                <h3 className="mt-3 font-display text-base font-semibold text-ink-100">
                  {item.website ? (
                    <a href={item.website} target="_blank" rel="noreferrer" className="hover:underline">
                      {item.institution}
                    </a>
                  ) : (
                    item.institution
                  )}
                </h3>
                <p className="mt-2 text-sm text-ink-300">{item.degree}</p>
                <p className="mt-1 text-sm text-ink-500">{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
