import { Trophy, Code2, GitBranch, GraduationCap, Swords } from "lucide-react";
import { achievements } from "~/data/achievements";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";
import { AchievementItem } from "~/types";

const iconMap: Record<AchievementItem["category"], typeof Trophy> = {
  hackathon: Trophy,
  coding: Code2,
  opensource: GitBranch,
  academic: GraduationCap,
  sport: Swords,
};

export function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Achievements"
          title="Hackathons, code, and the discipline behind both."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.category];
            return (
              <Reveal key={item.id} delay={i * 0.05}>
                <div className="glass-panel h-full rounded-xl2 p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-gradient-soft">
                    <Icon className="h-5 w-5 text-accent-purple" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-ink-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
