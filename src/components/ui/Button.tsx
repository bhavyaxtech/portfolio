import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "~/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type BaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode;
  className?: string;
};

type ButtonAsButton = BaseProps & {
  as?: "button";
  onClick?: () => void;
  type?: "button" | "submit";
};

type ButtonAsLink = BaseProps & {
  as: "a";
  href: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-gradient text-white shadow-glow-blue hover:shadow-glow-purple border border-transparent",
  secondary:
    "glass-panel text-ink-100 hover:border-white/20 hover:bg-white/[0.06]",
  ghost: "text-ink-300 hover:text-ink-100",
};

export function Button(props: ButtonProps) {
  const { children, variant = "primary", icon, className } = props;
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.25);
    y.set(relY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedClasses = cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 font-display text-sm font-medium tracking-tight transition-colors duration-200",
    variantClasses[variant],
    className
  );

  const content = (
    <>
      {children}
      {icon}
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {props.as === "a" ? (
        <a
          href={props.href}
          target={props.target}
          rel={props.rel}
          download={props.download}
          className={sharedClasses}
        >
          {content}
        </a>
      ) : (
        <button
          type={props.type ?? "button"}
          onClick={props.onClick}
          className={sharedClasses}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
