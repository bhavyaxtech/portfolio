import { Briefcase, GitPullRequest, Users } from "lucide-react";
import { experience } from "~/data/experience";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";
import { ExperienceItem } from "~/types";

const iconMap: Record<ExperienceItem["type"], typeof Briefcase> = {
  internship: Briefcase,
  opensource: GitPullRequest,
  leadership: Users,
};

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Where the work has actually happened."
          description="Internship, open-source, and leadership work — in the order it happened."
        />

        <div className="relative">
          <div className="absolute bottom-0 left-[19px] top-2 w-px bg-gradient-to-b from-accent-blue/40 via-accent-purple/30 to-transparent sm:left-[23px]" />

          <div className="space-y-10">
            {experience.map((item, i) => {
              const Icon = iconMap[item.type];
              return (
                <Reveal key={item.id} delay={i * 0.06}>
                  <div className="relative flex gap-5 sm:gap-6">
                    <div className="glass-panel relative z-10 flex h-10 w-10 flex-none items-center justify-center rounded-full sm:h-12 sm:w-12">
                      <Icon className="h-4 w-4 text-accent-purple sm:h-5 sm:w-5" />
                    </div>

                    <div className="glass-panel flex-1 rounded-xl2 p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-ink-100">
                          {item.role} · {item.org}
                        </h3>
                        <span className="font-mono text-xs text-ink-500">{item.duration}</span>
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {item.points.map((point, idx) => (
                          <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-ink-500">
                            <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent-blue" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
