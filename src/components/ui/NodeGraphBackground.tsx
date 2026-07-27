import { motion, useReducedMotion } from "framer-motion";

type Node = { id: string; x: number; y: number; r: number };
type Edge = { from: string; to: string };

const nodes: Node[] = [
  { id: "q", x: 90, y: 300, r: 7 },
  { id: "n1", x: 230, y: 160, r: 4.5 },
  { id: "n2", x: 250, y: 300, r: 4.5 },
  { id: "n3", x: 220, y: 430, r: 4.5 },
  { id: "n4", x: 400, y: 90, r: 4 },
  { id: "n5", x: 420, y: 220, r: 5 },
  { id: "n6", x: 400, y: 360, r: 4 },
  { id: "n7", x: 430, y: 480, r: 4.5 },
  { id: "n8", x: 580, y: 150, r: 4 },
  { id: "n9", x: 600, y: 280, r: 6 },
  { id: "n10", x: 570, y: 410, r: 4 },
  { id: "out", x: 730, y: 280, r: 8 },
];

const edges: Edge[] = [
  { from: "q", to: "n1" },
  { from: "q", to: "n2" },
  { from: "q", to: "n3" },
  { from: "n1", to: "n4" },
  { from: "n1", to: "n5" },
  { from: "n2", to: "n5" },
  { from: "n2", to: "n6" },
  { from: "n3", to: "n6" },
  { from: "n3", to: "n7" },
  { from: "n4", to: "n8" },
  { from: "n5", to: "n9" },
  { from: "n6", to: "n9" },
  { from: "n7", to: "n10" },
  { from: "n8", to: "out" },
  { from: "n9", to: "out" },
  { from: "n10", to: "out" },
];

const findNode = (id: string) => nodes.find((n) => n.id === id)!;

export function NodeGraphBackground({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="edgeGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5B7CFA" />
          <stop offset="100%" stopColor="#9B6BFF" />
        </linearGradient>
        <radialGradient id="nodeGlow" r="1">
          <stop offset="0%" stopColor="#9B6BFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9B6BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {edges.map((edge, i) => {
        const from = findNode(edge.from);
        const to = findNode(edge.to);
        return (
          <motion.line
            key={`${edge.from}-${edge.to}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="url(#edgeGradient)"
            strokeWidth={1}
            initial={{ opacity: 0.12 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.14 }
                : { opacity: [0.1, 0.32, 0.1] }
            }
            transition={{
              duration: 3.6,
              delay: i * 0.18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {nodes.map((node, i) => (
        <g key={node.id}>
          <circle cx={node.x} cy={node.y} r={node.r * 4} fill="url(#nodeGlow)" opacity={0.25} />
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill="#0B0D18"
            stroke="url(#edgeGradient)"
            strokeWidth={1.4}
            animate={
              prefersReducedMotion
                ? {}
                : { cy: [node.y, node.y - 6, node.y] }
            }
            transition={{
              duration: 6 + (i % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.25,
            }}
          />
        </g>
      ))}
    </svg>
  );
}
