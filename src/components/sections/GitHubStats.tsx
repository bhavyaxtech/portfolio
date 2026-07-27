import { ArrowUpRight, Github, Star } from "lucide-react";
import { profile } from "~/data/profile";
import { repos } from "~/data/repos";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";
import { Button } from "~/components/ui/Button";

const GITHUB_USER = "bhavyaxtech";

export function GitHubStats() {
  return (
    <section id="github" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading
          eyebrow="GitHub"
          title="Open-source, in the open."
          description="Live stats pulled straight from my GitHub activity."
        />

        <Reveal>
          <div className="glass-panel overflow-hidden rounded-xl2 p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USER}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=9B6BFF&icon_color=5B7CFA&text_color=C4C7D6`}
                alt="GitHub stats for bhavyaxtech"
                loading="lazy"
                className="w-full rounded-lg"
              />
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USER}&layout=compact&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=9B6BFF&text_color=C4C7D6`}
                alt="Most used languages for bhavyaxtech"
                loading="lazy"
                className="w-full rounded-lg"
              />
            </div>
            <img
              src={`https://github-readme-activity-graph.vercel.app/graph?username=${GITHUB_USER}&theme=tokyo-night&hide_border=true&bg_color=00000000&color=9B6BFF&line=5B7CFA&point=F4F5F9`}
              alt="GitHub contribution activity graph for bhavyaxtech"
              loading="lazy"
              className="mt-6 w-full rounded-lg"
            />
          </div>
        </Reveal>

        <div className="mt-14">
          <h3 className="mb-6 font-display text-lg font-semibold text-ink-100">
            Featured Repositories
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {repos.map((repo, i) => (
              <Reveal key={repo.name} delay={i * 0.05}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-panel group flex h-full flex-col justify-between rounded-xl2 p-5 hover:border-white/20"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Github className="h-4 w-4 text-ink-500" />
                        <span className="font-mono text-sm text-ink-100">{repo.name}</span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-700 transition-colors group-hover:text-accent-purple" />
                    </div>
                    <p className="text-sm leading-relaxed text-ink-500">{repo.description}</p>
                  </div>
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-ink-500">
                    <Star className="h-3 w-3" />
                    {repo.language}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button as="a" href={profile.social.github} target="_blank" rel="noreferrer" variant="secondary" icon={<ArrowUpRight className="h-4 w-4" />}>
            View full GitHub profile
          </Button>
        </div>
      </div>
    </section>
  );
}
