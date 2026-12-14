import { hashSeed } from "@/lib/utils";
import { cn } from "@/lib/utils";

/**
 * Generated cover for projects without an image: a blueprint grid with a small
 * node graph seeded from the title, so each project gets a stable, distinct cover.
 */
export function CoverArt({
  title,
  accent,
  className,
}: {
  title: string;
  accent: string;
  className?: string;
}) {
  const seed = hashSeed(title);
  const nodes = Array.from({ length: 7 }, (_, index) => {
    const n = seed + index * 131;
    return {
      x: 52 + ((n * 7) % 42),
      // Kept in the middle band so wide covers (which crop top and bottom) still show every node.
      y: 32 + ((n * 13) % 36),
      r: 0.9 + (n % 3) * 0.5,
    };
  });

  return (
    <div className={cn("relative isolate overflow-hidden bg-panel", className)}>
      <div
        className="cover-zoom absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 78% 40%, ${accent}2e, transparent 55%), linear-gradient(to right, var(--color-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--color-grid) 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 32px 32px, 32px 32px",
        }}
      />
      <svg
        className="cover-zoom absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        {nodes.slice(1).map((node, index) => {
          const from = nodes[index];
          return (
            <line
              key={`l-${index}`}
              x1={from.x}
              y1={from.y}
              x2={node.x}
              y2={node.y}
              stroke={accent}
              strokeWidth="0.25"
              opacity="0.55"
            />
          );
        })}
        {nodes.map((node, index) => (
          <g key={`n-${index}`}>
            <circle cx={node.x} cy={node.y} r={node.r * 2.2} fill={accent} opacity="0.08" />
            <circle cx={node.x} cy={node.y} r={node.r} style={{ fill: "var(--color-bg)" }} stroke={accent} strokeWidth="0.35" />
          </g>
        ))}
      </svg>
      <div className="absolute bottom-0 left-0 p-5 md:p-7">
        <p className="font-mono text-[0.6875rem] text-subtle">
          <span style={{ color: accent }}>●</span> {title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
        </p>
      </div>
    </div>
  );
}
