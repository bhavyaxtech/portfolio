import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navSections } from "~/data/navigation";
import { useActiveSection } from "~/hooks/useActiveSection";
import { scrollToId, cn } from "~/lib/utils";

export function Navbar() {
  const activeId = useActiveSection();
  const [open, setOpen] = useState(false);

  const handleNav = (id: string) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="container-shell">
        <div className="mt-4 flex items-center justify-between rounded-full border border-white/[0.07] bg-bg/70 px-4 py-2.5 backdrop-blur-xl">
          <button
            onClick={() => handleNav("home")}
            className="font-display text-sm font-semibold tracking-tight text-ink-100"
            aria-label="Go to top"
          >
            Bhavya<span className="text-accent-purple">.</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navSections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleNav(section.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-2 font-sans text-sm transition-colors",
                  activeId === section.id
                    ? "text-ink-100"
                    : "text-ink-500 hover:text-ink-300"
                )}
              >
                {activeId === section.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{section.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              className="rounded-full p-2 text-ink-300 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container-shell md:hidden"
          >
            <div className="mt-2 grid gap-1 rounded-2xl border border-white/[0.07] bg-bg-elevated/95 p-3 backdrop-blur-xl">
              {navSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleNav(section.id)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-left font-sans text-sm",
                    activeId === section.id
                      ? "bg-white/[0.06] text-ink-100"
                      : "text-ink-500"
                  )}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
