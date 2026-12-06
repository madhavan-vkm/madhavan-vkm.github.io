/**
 * Fine line-art telecom illustrations rendered as inline SVG.
 * Colour comes from `currentColor`; visibility is controlled by the parent's opacity (5–8%).
 */

const nodes: [number, number][] = [
  [80, 90], [260, 60], [430, 150], [610, 80], [800, 140], [980, 70], [1160, 130], [1360, 80],
  [170, 250], [380, 300], [560, 240], [740, 330], [930, 260], [1110, 320], [1300, 260],
  [520, 470], [700, 520], [880, 450], [1040, 560], [640, 700], [820, 760], [1000, 720],
];
const links: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [0, 8], [1, 8], [2, 9], [8, 9], [9, 10], [2, 10],
  [3, 10], [10, 11], [4, 11], [11, 12], [5, 12], [12, 13], [6, 13], [13, 14], [7, 14], [10, 15], [15, 16],
  [11, 16], [16, 17], [12, 17], [17, 18], [13, 18], [16, 19], [19, 20], [17, 20], [20, 21], [18, 21],
];

export function Topology({ dense = false }: { dense?: boolean }) {
  return (
    <g fill="none" stroke="currentColor">
      {links.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} strokeWidth={dense ? 1.2 : 1} />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i % 3 === 0 ? 7 : 4.5} strokeWidth={1.2} />
          {i % 3 === 0 && <circle cx={x} cy={y} r={2} fill="currentColor" stroke="none" />}
        </g>
      ))}
    </g>
  );
}

function Tower({ x, y, h }: { x: number; y: number; h: number }) {
  const top = y - h;
  const half = h * 0.16;
  const rungs = 9;
  const lines: JSX.Element[] = [];
  for (let i = 0; i < rungs; i++) {
    const t1 = i / rungs;
    const t2 = (i + 1) / rungs;
    const w1 = half * (1 - t1 * 0.82);
    const w2 = half * (1 - t2 * 0.82);
    const y1 = y - h * t1;
    const y2 = y - h * t2;
    lines.push(<line key={`h${i}`} x1={x - w1} y1={y1} x2={x + w1} y2={y1} />);
    lines.push(<line key={`a${i}`} x1={x - w1} y1={y1} x2={x + w2} y2={y2} />);
    lines.push(<line key={`b${i}`} x1={x + w1} y1={y1} x2={x - w2} y2={y2} />);
  }
  const tw = half * 0.18;
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.3}>
      <line x1={x - half} y1={y} x2={x - tw} y2={top} />
      <line x1={x + half} y1={y} x2={x + tw} y2={top} />
      {lines}
      <line x1={x} y1={top} x2={x} y2={top - 40} />
      {/* sector antennas */}
      <rect x={x - tw - 16} y={top + 4} width={9} height={42} rx={2} />
      <rect x={x + tw + 7} y={top + 4} width={9} height={42} rx={2} />
      <rect x={x - 4.5} y={top - 2} width={9} height={36} rx={2} />
      {/* microwave dish */}
      <ellipse cx={x + tw + 26} cy={top + 80} rx={8} ry={16} />
      {/* 5G radio waves */}
      {[30, 55, 80, 105].map((r) => (
        <path key={r} d={`M ${x + r * 0.7} ${top - 40 - r * 0.7} A ${r} ${r} 0 0 1 ${x + r * 0.7} ${top - 40 + r * 0.7}`} />
      ))}
      {[30, 55, 80, 105].map((r) => (
        <path key={`l${r}`} d={`M ${x - r * 0.7} ${top - 40 - r * 0.7} A ${r} ${r} 0 0 0 ${x - r * 0.7} ${top - 40 + r * 0.7}`} />
      ))}
    </g>
  );
}

function ServerRack({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const units = 14;
  const uh = (h - 24) / units;
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.2}>
      <rect x={x} y={y} width={w} height={h} rx={3} />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} />
      {Array.from({ length: units }).map((_, i) => {
        const uy = y + 12 + i * uh;
        return (
          <g key={i}>
            <rect x={x + 12} y={uy + 2} width={w - 24} height={uh - 4} />
            <circle cx={x + 22} cy={uy + uh / 2} r={2} fill="currentColor" stroke="none" />
            <circle cx={x + 30} cy={uy + uh / 2} r={2} />
            {Array.from({ length: 5 }).map((__, j) => (
              <line key={j} x1={x + w - 70 + j * 10} y1={uy + 6} x2={x + w - 70 + j * 10} y2={uy + uh - 6} />
            ))}
          </g>
        );
      })}
    </g>
  );
}

function Router({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.2}>
      <rect x={x} y={y} width={200} height={44} rx={4} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={x + 14 + i * 13} y={y + 14} width={9} height={8} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={`b${i}`} x={x + 14 + i * 13} y={y + 26} width={9} height={8} />
      ))}
      <line x1={x + 40} y1={y} x2={x + 40} y2={y - 60} />
      <line x1={x + 160} y1={y} x2={x + 160} y2={y - 60} />
      <path d={`M ${x + 40} ${y + 44} C ${x + 40} ${y + 110}, ${x - 140} ${y + 70}, ${x - 200} ${y + 140}`} />
      <path d={`M ${x + 100} ${y + 44} C ${x + 100} ${y + 120}, ${x + 260} ${y + 90}, ${x + 330} ${y + 160}`} />
      <path d={`M ${x + 160} ${y + 44} C ${x + 170} ${y + 140}, ${x + 40} ${y + 130}, ${x + 20} ${y + 200}`} />
    </g>
  );
}

function CoreDiagram({ x, y }: { x: number; y: number }) {
  const boxes: [string, number, number][] = [
    ["AMF", 0, 0], ["SMF", 130, 0], ["PCF", 260, 0], ["UDM", 390, 0],
    ["NRF", 65, 110], ["AUSF", 195, 110], ["CHF", 325, 110],
    ["UPF", 130, 220], ["DN", 300, 220],
  ];
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.2} fontFamily="Arial, sans-serif" fontSize={15}>
      <line x1={x - 20} y1={y + 75} x2={x + 480} y2={y + 75} strokeDasharray="5 5" />
      {boxes.map(([label, dx, dy]) => (
        <g key={label}>
          <rect x={x + dx} y={y + dy} width={90} height={44} rx={3} />
          <text x={x + dx + 45} y={y + dy + 27} textAnchor="middle" fill="currentColor" stroke="none">{label}</text>
        </g>
      ))}
      {[45, 175, 305, 435].map((cx) => (
        <line key={cx} x1={x + cx} y1={y + 44} x2={x + cx} y2={y + 75} />
      ))}
      {[110, 240, 370].map((cx) => (
        <line key={cx} x1={x + cx} y1={y + 75} x2={x + cx} y2={y + 110} />
      ))}
      <line x1={x + 175} y1={y + 44} x2={x + 175} y2={y + 220} strokeDasharray="2 4" />
      <line x1={x + 220} y1={y + 242} x2={x + 300} y2={y + 242} />
      <text x={x + 260} y={y + 236} textAnchor="middle" fill="currentColor" stroke="none" fontSize={12}>N6</text>
      <text x={x + 186} y={y + 200} fill="currentColor" stroke="none" fontSize={12}>N4</text>
    </g>
  );
}

function Fibers() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1}>
      {[0, 10, 20, 30, 40].map((o) => (
        <path key={o} d={`M -20 ${640 + o} C 300 ${560 + o}, 520 ${880 + o}, 860 ${800 + o} S 1300 ${640 + o}, 1480 ${700 + o}`} />
      ))}
    </g>
  );
}

function DataCentre({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.2}>
      <path d={`M ${x} ${y + 120} L ${x} ${y + 30} L ${x + 90} ${y} L ${x + 260} ${y} L ${x + 260} ${y + 120} Z`} />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={x + 20 + i * 38} y={y + 40} width={26} height={70} />
      ))}
      <line x1={x - 30} y1={y + 120} x2={x + 300} y2={y + 120} />
    </g>
  );
}

/** Full-page fixed background (5–8% opacity via CSS). */
export function BackgroundArt() {
  return (
    <div className="bg-art" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <Topology />
        <Fibers />
        <Tower x={150} y={900} h={430} />
        <ServerRack x={1210} y={430} w={170} h={430} />
        <Router x={560} y={840} />
        <CoreDiagram x={760} y={560} />
        <DataCentre x={300} y={770} />
      </svg>
    </div>
  );
}

/** Hero overlay artwork (white lines at ~7% on navy). */
export function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <Topology dense />
        <Tower x={1180} y={900} h={520} />
        <CoreDiagram x={180} y={600} />
      </svg>
    </div>
  );
}

/** Artwork for featured article panels. */
export function FeatureArt() {
  return (
    <svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g transform="scale(0.55)">
        <Topology dense />
      </g>
      <Tower x={560} y={440} h={300} />
    </svg>
  );
}
