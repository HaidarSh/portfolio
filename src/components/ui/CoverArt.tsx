import { hashSeed } from "@/lib/utils";
import { cn } from "@/lib/utils";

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
  const shapes = Array.from({ length: 6 }, (_, index) => {
    const n = seed + index * 97;
    return {
      x: 8 + (n % 78),
      y: 10 + ((n * 3) % 72),
      r: 18 + (n % 42),
      opacity: 0.18 + ((n % 40) / 100),
      rotate: n % 360,
    };
  });

  return (
    <div className={cn("relative isolate overflow-hidden bg-ink", className)}>
      <div
        className="cover-zoom absolute inset-0"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${accent}55, transparent 36%), radial-gradient(circle at 80% 70%, ${accent}22, #070708 62%)`,
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {shapes.map((shape, index) => (
          <g key={index} transform={`rotate(${shape.rotate} 50 50)`}>
            <circle
              cx={shape.x}
              cy={shape.y}
              r={shape.r / 4}
              fill="none"
              stroke={accent}
              strokeWidth="0.35"
              opacity={shape.opacity}
            />
            <rect
              x={shape.x / 2}
              y={shape.y / 3}
              width={18 + (index % 3) * 8}
              height={0.35}
              fill={accent}
              opacity={0.45}
            />
          </g>
        ))}
        <text
          x="8"
          y="88"
          fill={accent}
          fontSize="7"
          fontFamily="serif"
          opacity="0.7"
        >
          {title.slice(0, 18)}
        </text>
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,8,0.55),transparent_45%)]" />
    </div>
  );
}
