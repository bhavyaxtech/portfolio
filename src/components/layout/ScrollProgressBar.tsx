import { motion } from "framer-motion";
import { useScrollProgress } from "~/hooks/useScrollProgress";

export function ScrollProgressBar() {
  const progress = useScrollProgress();

  return (
    <div className="fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent">
      <motion.div
        className="h-full bg-accent-gradient"
        style={{ width: `${progress}%` }}
        transition={{ ease: "linear" }}
      />
    </div>
  );
}
