import type { CoverMotif } from "@/data/portfolio";

/** Small deterministic PRNG so covers render identically on server and client. */
function seeded(seedText: string) {
  let seed = 0;
  for (let i = 0; i < seedText.length; i++) seed = (Math.imul(31, seed) + seedText.charCodeAt(i)) | 0;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 400;
const H = 250;
const r2 = (value: number) => Math.round(value * 100) / 100;

function Motif({ motif, seed, stroke, soft }: { motif: CoverMotif; seed: string; stroke: string; soft: string }) {
  // Create the PRNG per render: a shared stateful closure would advance across
  // React's double/re-renders and produce output that differs from the server.
  const rand = seeded(seed);
  switch (motif) {
    case "orbit": {
      const cx = 280;
      const cy = 125;
      return (
        <g fill="none" stroke={stroke}>
          {[0, 60, 120].map((angle) => (
            <ellipse key={angle} cx={cx} cy={cy} rx={110} ry={38} strokeWidth={1.2} opacity={0.7} transform={`rotate(${angle} ${cx} ${cy})`} />
          ))}
          <circle cx={cx} cy={cy} r={14} fill={stroke} opacity={0.9} />
          <circle cx={cx} cy={cy} r={30} stroke={soft} strokeWidth={10} opacity={0.35} />
          {[0, 1, 2].map((i) => {
            const a = (i * 2 * Math.PI) / 3 + 0.6;
            return <circle key={i} cx={r2(cx + Math.cos(a) * 100)} cy={r2(cy + Math.sin(a) * 34)} r={4.5} fill={stroke} />;
          })}
        </g>
      );
    }
    case "circuit": {
      const paths = Array.from({ length: 9 }, (_, i) => {
        let x = 150 + rand() * 60;
        let y = 20 + i * 25;
        let d = `M${r2(x)} ${r2(y)}`;
        for (let step = 0; step < 4; step++) {
          x += 30 + rand() * 50;
          d += ` H${r2(x)}`;
          y += (rand() - 0.5) * 50;
          d += ` V${r2(y)}`;
        }
        return { d, x, y };
      });
      return (
        <g fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round">
          <rect x={225} y={85} width={80} height={80} rx={10} stroke={stroke} strokeWidth={1.6} fill={soft} fillOpacity={0.25} />
          {paths.map((path, i) => (
            <g key={i} opacity={0.75}>
              <path d={path.d} />
              <circle cx={r2(path.x)} cy={r2(path.y)} r={3.5} fill={stroke} />
            </g>
          ))}
        </g>
      );
    }
    case "graph": {
      const points: (readonly [number, number])[] = [];
      for (let i = 0, y = 170; i < 22; i++) {
        y = Math.max(40, Math.min(210, y + (rand() - 0.55) * 34));
        points.push([140 + i * 12, y]);
      }
      const line = points.map(([px, py]) => `${px},${r2(py)}`).join(" ");
      return (
        <g>
          {[60, 110, 160, 210].map((gy) => (
            <line key={gy} x1={130} x2={400} y1={gy} y2={gy} stroke={stroke} strokeOpacity={0.12} />
          ))}
          <polygon points={`140,230 ${line} 392,230`} fill={soft} opacity={0.35} />
          <polyline points={line} fill="none" stroke={stroke} strokeWidth={2} strokeLinejoin="round" />
          <circle cx={points.at(-1)![0]} cy={r2(points.at(-1)![1])} r={5} fill={stroke} />
        </g>
      );
    }
    case "wave": {
      return (
        <g fill="none" stroke={stroke} strokeLinecap="round">
          {Array.from({ length: 7 }, (_, i) => {
            const amp = 14 + rand() * 22;
            const freq = 0.02 + rand() * 0.015;
            const phase = rand() * Math.PI * 2;
            let d = "";
            for (let x = 120; x <= W; x += 8) {
              const y = 60 + i * 22 + Math.sin(x * freq + phase) * amp;
              d += `${x === 120 ? "M" : "L"}${x} ${r2(y)} `;
            }
            return <path key={i} d={d} strokeWidth={1.4} opacity={0.2 + i * 0.11} />;
          })}
        </g>
      );
    }
    case "bars": {
      return (
        <g>
          {Array.from({ length: 11 }, (_, i) => {
            const h = 30 + rand() * 150;
            return (
              <rect
                key={i}
                x={150 + i * 22}
                y={r2(215 - h)}
                width={13}
                height={r2(h)}
                rx={3}
                fill={i % 4 === 2 ? stroke : soft}
                opacity={i % 4 === 2 ? 0.95 : 0.55}
              />
            );
          })}
          <line x1={140} x2={400} y1={216} y2={216} stroke={stroke} strokeOpacity={0.4} />
        </g>
      );
    }
    case "stack": {
      return (
        <g fill="none" stroke={stroke} strokeWidth={1.4}>
          {[0, 1, 2, 3].map((i) => {
            const y = 170 - i * 34;
            return (
              <path
                key={i}
                d={`M200 ${y} L280 ${y - 34} L360 ${y} L280 ${y + 34} Z`}
                fill={i === 3 ? stroke : soft}
                fillOpacity={i === 3 ? 0.85 : 0.18 + i * 0.08}
                opacity={0.9}
              />
            );
          })}
        </g>
      );
    }
    case "nodes": {
      const nodes = Array.from({ length: 14 }, () => [150 + rand() * 230, 25 + rand() * 200] as const);
      const edges: [number, number][] = [];
      nodes.forEach(([ax, ay], i) => {
        nodes.forEach(([bx, by], j) => {
          if (j > i && Math.hypot(ax - bx, ay - by) < 85) edges.push([i, j]);
        });
      });
      return (
        <g>
          {edges.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={r2(nodes[a][0])}
              y1={r2(nodes[a][1])}
              x2={r2(nodes[b][0])}
              y2={r2(nodes[b][1])}
              stroke={stroke}
              strokeOpacity={0.35}
            />
          ))}
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={r2(x)} cy={r2(y)} r={i % 5 === 0 ? 7 : 3.5} fill={i % 5 === 0 ? stroke : soft} />
          ))}
        </g>
      );
    }
    case "grid":
    default: {
      return (
        <g>
          {Array.from({ length: 8 }, (_, row) =>
            Array.from({ length: 11 }, (_, col) => {
              const v = rand();
              return (
                <rect
                  key={`${row}-${col}`}
                  x={150 + col * 22}
                  y={30 + row * 24}
                  width={16}
                  height={16}
                  rx={4}
                  fill={v > 0.82 ? stroke : soft}
                  opacity={v > 0.82 ? 0.95 : 0.12 + v * 0.35}
                />
              );
            }),
          )}
        </g>
      );
    }
  }
}

/** Generative artwork used for projects that don't have a screenshot yet. */
export function ProjectCover({
  slug,
  title,
  motif,
  hue,
  className,
}: {
  slug: string;
  title: string;
  motif: CoverMotif;
  hue: number;
  className?: string;
}) {
  const stroke = `hsl(${hue} 95% 68%)`;
  const soft = `hsl(${hue} 70% 45%)`;
  const id = `cover-${slug}`;
  const monogram = title
    .split(/[\s-]+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={`${title} cover artwork`}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="75%" cy="30%" r="90%">
          <stop offset="0%" stopColor={`hsl(${hue} 45% 16%)`} />
          <stop offset="100%" stopColor={`hsl(${hue} 30% 5%)`} />
        </radialGradient>
        <pattern id={`${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={stroke} opacity="0.12" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-bg)`} />
      <rect width={W} height={H} fill={`url(#${id}-dots)`} />
      <Motif motif={motif} seed={slug} stroke={stroke} soft={soft} />
      <text x={26} y={H - 28} fill={stroke} opacity={0.9} fontSize={64} fontWeight={600} letterSpacing={-3} fontFamily="var(--font-geist-sans), sans-serif">
        {monogram}
      </text>
      <text x={28} y={36} fill={stroke} opacity={0.55} fontSize={11} letterSpacing={2} fontFamily="var(--font-geist-mono), monospace">
        {`/${slug}`.toUpperCase().slice(0, 28)}
      </text>
    </svg>
  );
}
