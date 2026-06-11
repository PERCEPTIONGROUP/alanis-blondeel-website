import type { PaintColor } from "@/lib/types";

/*
  ColorField — an abstract, layered field of colour rendered purely in CSS.
  It stands in for a real photograph until one is added, and reads as an
  intentional painterly block (matching Alanis' style) rather than a broken image.
  Output is fully deterministic from `seed`, so server and client render identically.
*/

const COLOR_VAR: Record<PaintColor, string> = {
  orange: "var(--orange)",
  terra: "var(--terra)",
  ochre: "var(--ochre)",
  petrol: "var(--petrol)",
  cobalt: "var(--cobalt)",
  blush: "var(--blush)",
  plum: "var(--plum)",
  moss: "var(--moss)",
};

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Seeded pseudo-random sequence in [0, 1). */
function makeRng(seed: number) {
  let s = seed || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

export default function ColorField({
  palette,
  seed,
  className = "",
  blobs = 4,
}: {
  palette: PaintColor[];
  seed: string;
  className?: string;
  blobs?: number;
}) {
  const rng = makeRng(hash(seed));
  const base = palette[0] ?? "ochre";
  const shapes = Array.from({ length: blobs }, (_, i) => {
    const color = palette[(i + 1) % palette.length] ?? base;
    const size = 55 + rng() * 70; // % of container
    const top = -15 + rng() * 90;
    const left = -15 + rng() * 90;
    const rot = rng() * 360;
    const radius = rng() > 0.5 ? "50%" : `${20 + rng() * 40}%`;
    const blur = 6 + rng() * 26;
    const opacity = 0.7 + rng() * 0.3;
    return { color, size, top, left, rot, radius, blur, opacity, i };
  });

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: COLOR_VAR[base] }}
      aria-hidden="true"
    >
      {shapes.map((s) => (
        <span
          key={s.i}
          className="absolute"
          style={{
            width: `${s.size}%`,
            height: `${s.size}%`,
            top: `${s.top}%`,
            left: `${s.left}%`,
            background: COLOR_VAR[s.color],
            borderRadius: s.radius,
            transform: `rotate(${s.rot}deg)`,
            filter: `blur(${s.blur}px)`,
            opacity: s.opacity,
            mixBlendMode: "multiply",
          }}
        />
      ))}
      {/* soft top sheen for depth */}
      <span
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.18), rgba(0,0,0,0.06) 70%)",
        }}
      />
    </div>
  );
}
