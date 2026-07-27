import { BadgeCheck } from "lucide-react";
import { certifications } from "~/data/certifications";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";

export function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading eyebrow="Certifications" title="Learning paths I've actually completed." />

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={i * 0.05}>
              <div className="glass-panel flex h-full gap-4 rounded-xl2 p-6">
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-accent-gradient-soft">
                  <BadgeCheck className="h-5 w-5 text-accent-blue" />
                </div>
                <div>
                  <p className="eyebrow mb-1">{cert.issuer}</p>
                  <h3 className="font-display text-base font-semibold text-ink-100">{cert.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{cert.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
