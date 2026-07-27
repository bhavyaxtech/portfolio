import { GraduationCap, Briefcase, Sparkles, MapPin } from "lucide-react";
import { profile } from "~/data/profile";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";

const quickFacts = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.Tech CSE, Anurag University - CGPA 8.76, Class of 2027",
  },
  {
    icon: Briefcase,
    label: "Currently",
    value: "AI Intern at Xtragrad Pvt. Ltd. (AICTE Internship Initiative)",
  },
  {
    icon: Sparkles,
    label: "Focus",
    value: "RAG pipelines, OCR-grounded software systems, and full-stack product delivery",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: profile.location,
  },
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading
          eyebrow="About"
          title="Building software systems that ship, not just demo well."
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <Reveal className="lg:col-span-3">
            <div className="space-y-5 text-base leading-relaxed text-ink-300">
              {profile.summary.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="glass-panel space-y-5 rounded-xl2 p-6">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex gap-3">
                  <div className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-accent-gradient-soft">
                    <fact.icon className="h-4 w-4 text-accent-blue" />
                  </div>
                  <div>
                    <p className="eyebrow mb-1">{fact.label}</p>
                    <p className="text-sm leading-snug text-ink-300">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
