import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { profile } from "~/data/profile";
import { Button } from "~/components/ui/Button";
import { TypingText } from "~/components/ui/TypingText";
import { NodeGraphBackground } from "~/components/ui/NodeGraphBackground";
import { scrollToId } from "~/lib/utils";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <NodeGraphBackground className="absolute inset-0 h-full w-full opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/0 via-bg/40 to-bg" />
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent-blue/10 blur-[120px]" />
      </div>

      <div className="container-shell relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-panel mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-ink-300">
              Open to work — {profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-100 sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-4 font-display text-2xl font-medium tracking-tight sm:text-3xl"
          >
            <TypingText words={profile.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button as="a" href="/bhavya-sri-akkenapally-resume.pdf" download icon={<Download className="h-4 w-4" />}>
              Download résumé
            </Button>
            <Button as="a" href={profile.social.github} target="_blank" rel="noreferrer" variant="secondary" icon={<Github className="h-4 w-4" />}>
              GitHub
            </Button>
            <Button as="a" href={profile.social.linkedin} target="_blank" rel="noreferrer" variant="secondary" icon={<Linkedin className="h-4 w-4" />}>
              LinkedIn
            </Button>
            <Button variant="ghost" onClick={() => scrollToId("contact")} icon={<ArrowRight className="h-4 w-4" />}>
              Contact me
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
