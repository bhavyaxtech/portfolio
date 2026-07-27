import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, Twitter, CheckCircle2 } from "lucide-react";
import { profile } from "~/data/profile";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/ui/Reveal";
import { Button } from "~/components/ui/Button";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const initialState: FormState = { name: "", email: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a recruiter"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.social.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(initialState);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something worth shipping."
          description={profile.openTo}
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <Reveal className="lg:col-span-2">
            <div className="glass-panel h-full rounded-xl2 p-6">
              <p className="eyebrow mb-4">Reach me directly</p>
              <a
                href={`mailto:${profile.social.email}`}
                className="flex items-center gap-3 text-sm text-ink-300 hover:text-ink-100"
              >
                <Mail className="h-4 w-4 text-accent-blue" />
                {profile.social.email}
              </a>

              <div className="my-6 h-px bg-white/[0.06]" />

              <p className="eyebrow mb-4">Find me elsewhere</p>
              <div className="flex gap-3">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-ink-300 hover:border-white/20 hover:text-ink-100"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-ink-300 hover:border-white/20 hover:text-ink-100"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={profile.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-ink-300 hover:border-white/20 hover:text-ink-100"
                >
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-panel space-y-4 rounded-xl2 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs text-ink-500">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm text-ink-100 outline-none focus:border-accent-purple/50"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs text-ink-500">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm text-ink-100 outline-none focus:border-accent-purple/50"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs text-ink-500">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full resize-none rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm text-ink-100 outline-none focus:border-accent-purple/50"
                  placeholder="What are you looking to build?"
                />
              </div>

              <div className="flex items-center gap-4">
                <Button as="button" type="submit" variant="primary" icon={<Send className="h-4 w-4" />}>
                  Send message
                </Button>
                {sent && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-1.5 text-sm text-emerald-400"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Opening your email client…
                  </motion.span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
