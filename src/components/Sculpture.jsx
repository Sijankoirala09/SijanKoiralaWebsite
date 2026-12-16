import { useEffect, useMemo, useRef, useState } from "react";
import { heroContent } from "../content.js";

/** Parametric anodized-titanium study: every rib is a projected 3D curve. */
export function Sculpture() {
  const [variation, setVariation] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const formIndex = variation % heroContent.sculptureForms.length;

  const ribs = useMemo(() => {
    const result = [];
    const tilt = 0.88 + pointer.y * 0.22;
    const turn = -0.48 + pointer.x * 0.3 + variation * 0.4;
    const project = (x, y, z) => {
      const yy = y * Math.cos(tilt) - z * Math.sin(tilt);
      const zz = y * Math.sin(tilt) + z * Math.cos(tilt);
      return [
        260 + (x * Math.cos(turn) - yy * Math.sin(turn)),
        245 + (x * Math.sin(turn) + yy * Math.cos(turn)),
        zz,
      ];
    };

    for (let i = 0; i < 100; i++) {
      const u = (i / 100) * Math.PI * 2;
      const radius = 151 + (formIndex === 1 ? 13 * Math.cos(3 * u) : 0);
      const tube = 63 + (formIndex === 2 ? 14 * Math.sin(2 * u) : 0);
      const points = [];
      for (let j = 0; j <= 48; j++) {
        const v = (j / 48) * Math.PI * 2;
        points.push(
          project(
            (radius + tube * Math.cos(v)) * Math.cos(u),
            (radius + tube * Math.cos(v)) * Math.sin(u),
            tube * Math.sin(v),
          ),
        );
      }
      const depth = project(radius * Math.cos(u), radius * Math.sin(u), 0)[2];
      const light =
        58 +
        Math.sin(u - 0.5 + pointer.x * 0.5) * 14 +
        Math.cos(u * 2) * 4 +
        (depth / 200) * 5;
      result.push({
        d:
          points
            .map(
              (p, j) => `${j ? "L" : "M"}${p[0].toFixed(2)},${p[1].toFixed(2)}`,
            )
            .join(" ") + "Z",
        depth,
        fill: `hsl(214 58% ${Math.min(78, Math.max(36, light)).toFixed(1)}%)`,
      });
    }
    return result.sort((a, b) => a.depth - b.depth);
  }, [pointer, variation, formIndex]);

  const move = (event) => {
    if (
      event.pointerType === "touch" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const next = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setPointer(next));
  };

  return (
    <div
      className="sculpture"
      onPointerMove={move}
      onPointerLeave={() => {
        cancelAnimationFrame(frame.current);
        setPointer({ x: 0, y: 0 });
      }}
    >
      <svg
        className="sculpture-svg"
        viewBox="0 0 520 490"
        role="img"
        aria-label="An anodized blue sculptural loop made of a hundred fine ribs"
      >
        <defs>
          <radialGradient id="sculpture-halo" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#8bbcf8" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#b5d3f8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#dfebfa" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="235" r="215" fill="url(#sculpture-halo)" />
        <ellipse
          cx="265"
          cy="448"
          rx="124"
          ry="10"
          fill="#0b192e"
          opacity=".11"
        />
        <g stroke="#1b3f70" strokeWidth="0.7" strokeLinejoin="round">
          {ribs.map((rib, i) => (
            <path key={i} d={rib.d} fill={rib.fill} />
          ))}
        </g>
      </svg>
      <div className="sculpture-caption">
        <span>
          FIG. 0{formIndex + 1} · {heroContent.sculptureForms[formIndex]}
        </span>
        <div className="sculpture-controls">
          <div className="sculpture-steps" aria-label="Sculpture form presets">
            {heroContent.sculptureForms.map((label, idx) => (
              <button
                key={label}
                type="button"
                className={
                  idx === formIndex
                    ? "sculpture-step is-active"
                    : "sculpture-step"
                }
                aria-label={`Select form 0${idx + 1}: ${label}`}
                aria-pressed={idx === formIndex}
                onClick={() => setVariation(idx)}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="sculpture-next"
            onClick={() => setVariation((v) => v + 1)}
            aria-label="Change sculpture shape"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M19 8a8 8 0 1 0 1 7M19 3v5h-5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Next form</span>
          </button>
        </div>
      </div>
    </div>
  );
}
