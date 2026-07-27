import { motion } from "framer-motion";

export function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-10 w-10">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-blue border-r-accent-purple"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <p className="font-mono text-xs tracking-[0.2em] text-ink-700">LOADING</p>
      </div>
    </motion.div>
  );
}
