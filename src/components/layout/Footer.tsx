import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { profile } from "~/data/profile";
import { scrollToId } from "~/lib/utils";
import { navSections } from "~/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="container-shell flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <button
            onClick={() => scrollToId("home")}
            className="font-display text-lg font-semibold text-ink-100"
          >
            Bhavya<span className="text-accent-purple">.</span>
          </button>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            CSE engineer building retrieval-augmented and multimodal systems, one shipped
            project at a time.
          </p>
        </div>

        <div className="flex gap-16">
          <div>
            <p className="eyebrow mb-3">Navigate</p>
            <ul className="space-y-2">
              {navSections.slice(0, 5).map((section) => (
                <li key={section.id}>
                  <button
                    onClick={() => scrollToId(section.id)}
                    className="text-sm text-ink-500 hover:text-ink-100"
                  >
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-3">Connect</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-500 hover:text-ink-100"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-500 hover:text-ink-100"
                >
                  <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profile.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-ink-500 hover:text-ink-100"
                >
                  <Twitter className="h-3.5 w-3.5" /> Twitter
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.social.email}`}
                  className="flex items-center gap-2 text-sm text-ink-500 hover:text-ink-100"
                >
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-6">
        <div className="container-shell flex flex-col gap-2 text-xs text-ink-700 md:flex-row md:items-center md:justify-between">
          <p>© {year} Bhavya Sri Akkenapally. All rights reserved.</p>
          <p className="font-mono">Built with React · TypeScript · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
