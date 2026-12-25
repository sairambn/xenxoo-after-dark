import { useEffect, useState } from "react";

// An original night-palace backdrop: arches, lattice, lanterns and a polished floor.

/** A pointed horseshoe arch centred on x, from the floor up to its tip. */
const arch = (x: number, top: number, r: number, spring: number, floor = 720) =>
  `M${x - r * 0.86} ${floor}V${spring}C${x - r * 1.18} ${spring - r * 0.62} ${x - r * 0.55} ${top + r * 0.24} ${x} ${top}` +
  `C${x + r * 0.55} ${top + r * 0.24} ${x + r * 1.18} ${spring - r * 0.62} ${x + r * 0.86} ${spring}V${floor}Z`;

const arches: [x: number, top: number, r: number, spring: number][] = [
  [800, 40, 470, 430],
  [130, 250, 170, 480],
  [1470, 250, 170, 480],
];

const lamps: [x: number, y: number, s: number][] = [
  [330, 720, 1.15],
  [385, 720, 0.75],
  [1270, 720, 1.15],
  [1215, 720, 0.75],
  [60, 720, 0.9],
  [1540, 720, 0.9],
];

const hanging: [x: number, y: number][] = [
  [210, 190],
  [305, 120],
  [1295, 120],
  [1390, 190],
];

function Lantern({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle className="glow" cy="-45" r="90" fill="url(#px-halo)" />
      <path fill="#ffd978" d="M-20 -14L-26 -62 0 -82 26 -62 20 -14Z" />
      <path
        fill="none"
        stroke="#2a1a08"
        strokeWidth="4"
        d="M-20 -14L-26 -62 0 -82 26 -62 20 -14ZM0 -82V-14M-26 -62H26"
      />
      <path fill="#b7832c" d="M-24 -14H24L18 0H-18ZM-10 -82L0 -102 10 -82Z" />
    </g>
  );
}

const wide = { w: 1600, arches, lamps, hanging };
const tall: typeof wide = {
  w: 600,
  arches: [[300, 90, 215, 440]],
  lamps: [
    [108, 720, 0.7],
    [492, 720, 0.7],
  ],
  hanging: [
    [112, 80],
    [488, 80],
  ],
};

export function Palace({ banner = false }: { banner?: boolean }) {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 4/5)");
    const read = () => setNarrow(mq.matches);
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);
  const view = narrow && !banner ? tall : wide;
  const mid = view.w / 2;
  return (
    <svg
      className="palace"
      viewBox={`0 0 ${view.w} 900`}
      preserveAspectRatio={banner ? "xMidYMin slice" : "xMidYMax slice"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="px-wall" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#070c22" />
          <stop offset="1" stopColor="#1b2b62" />
        </linearGradient>
        <linearGradient id="px-niche" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#0a1030" />
          <stop offset=".52" stopColor="#2a2050" />
          <stop offset=".82" stopColor="#a8561f" />
          <stop offset="1" stopColor="#ffc75a" />
        </linearGradient>
        <linearGradient id="px-floor" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3a2a3c" />
          <stop offset=".25" stopColor="#111a40" />
          <stop offset="1" stopColor="#0a0f26" />
        </linearGradient>
        <radialGradient id="px-halo">
          <stop stopColor="#ffb33c" stopOpacity=".65" />
          <stop offset="1" stopColor="#ffb33c" stopOpacity="0" />
        </radialGradient>
        <pattern id="px-star" width="56" height="56" patternUnits="userSpaceOnUse">
          <path
            fill="none"
            stroke="#f2b63d"
            strokeWidth="1.2"
            d="M14 14h28v28H14ZM28 8l20 20-20 20L8 28ZM0 28h8M48 28h8M28 0v8M28 48v8"
          />
        </pattern>
      </defs>

      <rect width={view.w} height="720" fill="url(#px-wall)" />
      <rect width={view.w} height="720" fill="url(#px-star)" opacity=".13" />

      {view.arches.map(([x, top, r, spring]) => (
        <g key={x}>
          <path
            d={arch(x, top - 34, r + 40, spring)}
            fill="#101b47"
            stroke="#f2b63d"
            strokeWidth="2"
          />
          <path d={arch(x, top, r, spring)} fill="url(#px-niche)" />
          <path d={arch(x, top, r, spring)} fill="url(#px-star)" opacity=".22" />
          <path d={arch(x, top, r, spring)} fill="none" stroke="#f2b63d" strokeWidth="7" />
          <path
            d={arch(x, top + 22, r - 22, spring)}
            fill="none"
            stroke="#ffd978"
            strokeWidth="1.5"
          />
          {[-1, 1].map((side) => (
            <g key={side} transform={`translate(${x + side * (r * 0.86 + 20)} 0)`} fill="#c9932f">
              <rect x="-11" y={spring} width="22" height={720 - spring} />
              <rect x="-20" y={spring - 14} width="40" height="16" />
              <rect x="-19" y="704" width="38" height="16" />
            </g>
          ))}
        </g>
      ))}

      {view.hanging.map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} 0V${y}`} stroke="#c9932f" strokeWidth="2" />
          <Lantern x={x} y={y + 74} s={0.72} />
        </g>
      ))}

      <rect y="720" width={view.w} height="180" fill="url(#px-floor)" />
      <path
        d={`M0 720H${view.w}M${view.w * 0.08} 742H${view.w * 0.92}`}
        stroke="#f2b63d"
        strokeWidth="2"
        opacity=".6"
      />
      {[view.w * 0.2, mid, view.w * 0.8].map((x) => (
        <ellipse
          key={x}
          cx={x}
          cy="760"
          rx={x === mid ? view.w * 0.19 : view.w * 0.05}
          ry="34"
          fill="url(#px-halo)"
        />
      ))}
      <path
        d={`M${mid - 280} 770H${mid + 280}L${mid + 420} 880H${mid - 420}Z`}
        fill="#5c1530"
        stroke="#f2b63d"
        strokeWidth="5"
      />
      <path
        d={`M${mid - 248} 786H${mid + 248}L${mid + 350} 866H${mid - 350}Z`}
        fill="none"
        stroke="#f2b63d"
        strokeWidth="1.5"
      />

      {view.lamps.map(([x, y, s]) => (
        <Lantern key={x} x={x} y={y} s={s} />
      ))}
    </svg>
  );
}
