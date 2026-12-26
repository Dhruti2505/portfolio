import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/data/portfolio";

type Cover = { background: string; art: ReactNode };

const bar = (x: number, y: number, width: number, fill: string, height = 6) => (
  <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx={height / 2} fill={fill} />
);

const after = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

const covers: Record<Project["id"], Cover> = {
  energy: {
    background: "#f0a35e",
    art: (
      <>
        <rect x="36" y="30" width="248" height="190" rx="12" fill="#fff8ef" />
        {bar(54, 48, 70, "#3b2412", 8)}
        {[54, 130, 206].map((x) => <rect key={x} x={x} y="68" width="60" height="34" rx="6" fill="#fbe0c3" />)}
        {[54, 130, 206].map((x) => bar(x + 8, 78, 30, "#c9641c"))}
        {[26, 40, 34, 56, 48, 70].map((h, i) => (
          <rect key={i} className="art origin-bottom play:animate-grow" style={after(i * 0.07)} x={56 + i * 22} y={190 - h} width="13" height={h} rx="3" fill={i === 5 ? "#c9641c" : "#efb27c"} />
        ))}
        <path className="art play:animate-flash" style={after(0.3)} d="M232 116l-22 36h18l-6 32 26-42h-18z" fill="#c9641c" />
      </>
    ),
  },
  rebate: {
    background: "#58b8a0",
    art: (
      <>
        <rect x="44" y="26" width="150" height="190" rx="12" fill="#f3fffb" />
        {bar(62, 44, 60, "#0b4a35", 8)}
        {[66, 92, 118].map((y) => <rect key={y} x="62" y={y} width="114" height="18" rx="5" fill="#d3f0e6" />)}
        <path className="play:animate-draw" pathLength={1} d="M66 170c12-24 18-18 14 0s14-22 20-8 12-6 18-2 10 4 26-4" fill="none" stroke="#0b4a35" strokeWidth="2.5" strokeLinecap="round" />
        {bar(62, 182, 114, "#9fd6c5", 2)}
        <rect x="178" y="68" width="102" height="86" rx="12" fill="#0b4a35" />
        {[88, 110, 132].map((y, i) => (
          <g key={y}>
            <path className="play:animate-draw" style={after(0.5 + i * 0.2)} pathLength={1} d={`M192 ${y}l4 4 8-8`} fill="none" stroke="#7ff0c6" strokeWidth="3" />
            {bar(212, y - 3, 52, "#d3f0e6")}
          </g>
        ))}
      </>
    ),
  },
  pmx: {
    background: "#8f8be8",
    art: (
      <>
        <rect x="30" y="30" width="260" height="190" rx="12" fill="#f7f6ff" />
        {[["#e2e0fb", 3], ["#cbc8f6", 2], ["#b3aff0", 3]].map(([fill, count], col) => (
          <g key={col}>
            {bar(46 + col * 80, 46, 38, "#37328f", 7)}
            {Array.from({ length: Number(count) }, (_, row) => (
              <g key={row} className={col === 0 && row === 2 ? "art play:animate-carry" : undefined}>
                <rect x={46 + col * 80} y={64 + row * 46} width="68" height="38" rx="6" fill={String(fill)} />
                {bar(54 + col * 80, 74 + row * 46, 44, "#5a54c4", 5)}
                <circle cx={58 + col * 80} cy={92 + row * 46} r="4" fill="#37328f" />
              </g>
            ))}
          </g>
        ))}
      </>
    ),
  },
  convo: {
    background: "#6db4e6",
    art: (
      <>
        <rect x="34" y="28" width="252" height="190" rx="12" fill="#f4fbff" />
        <path d="M46 28h42v190H46a12 12 0 0 1-12-12V40a12 12 0 0 1 12-12z" fill="#12486e" />
        {[52, 74, 96, 118].map((y, i) => bar(44, y, 34, i === 1 ? "#8fd3ff" : "#3a7096"))}
        <g className="art play:animate-pop">
          <circle cx="108" cy="58" r="8" fill="#f0a35e" />
          <rect x="122" y="46" width="96" height="28" rx="10" fill="#d5ecfa" />
          {bar(132, 57, 70, "#12486e")}
        </g>
        <g className="art play:animate-pop" style={after(0.35)}>
          <rect x="170" y="86" width="98" height="28" rx="10" fill="#1f7fbd" />
          {bar(180, 97, 74, "#fff")}
        </g>
        <g className="art play:animate-pop" style={after(0.7)}>
          <circle cx="108" cy="138" r="8" fill="#58b8a0" />
          <rect x="122" y="126" width="116" height="28" rx="10" fill="#d5ecfa" />
          {bar(132, 137, 88, "#12486e")}
        </g>
        <rect x="102" y="170" width="168" height="20" rx="10" fill="none" stroke="#9ccbe8" strokeWidth="2" />
      </>
    ),
  },
  hands: {
    background: "#e9cf5f",
    art: (
      <>
        <rect x="52" y="22" width="98" height="200" rx="16" fill="#fffdf1" />
        <rect x="62" y="38" width="78" height="66" rx="8" fill="#f5e8ab" />
        <g className="art play:animate-drop">
          <path d="M101 50a14 14 0 0 1 14 14c0 11-14 26-14 26S87 75 87 64a14 14 0 0 1 14-14z" fill="#8a6a08" />
          <circle cx="101" cy="64" r="5" fill="#fffdf1" />
        </g>
        {[116, 142, 168].map((y) => (
          <g key={y}>
            <circle cx="72" cy={y + 6} r="8" fill="#e9cf5f" />
            {bar(86, y, 46, "#4f3d05", 5)}
            {bar(86, y + 9, 30, "#c9b567", 4)}
          </g>
        ))}
        <rect x="172" y="52" width="104" height="112" rx="12" fill="#4f3d05" />
        {["GET /tasks", "POST /otp", "PATCH /jobs"].map((line, i) => (
          <text key={line} x="184" y={82 + i * 28} fontSize="12" fontFamily="monospace" fill="#f5e8ab">{line}</text>
        ))}
      </>
    ),
  },
  standoff: {
    background: "#d9596b",
    art: (
      <>
        <rect x="30" y="30" width="260" height="190" rx="12" fill="#2a0d13" />
        {[48, 84, 128, 164].map((y) => (
          <g key={y}>
            <rect x="46" y={y} width="66" height="22" rx="5" fill="#5a1f2b" />
            {bar(54, y + 8, 36, "#f6b9c2")}
          </g>
        ))}
        {[66, 146].map((y) => (
          <g key={y}>
            <path className="play:animate-draw" pathLength={1} d={`M112 ${y - 7}h14v36h-14M126 ${y + 11}h14`} fill="none" stroke="#d9596b" strokeWidth="2" />
            <g className="art play:animate-pop" style={after(0.6)}>
              <rect x="140" y={y} width="56" height="22" rx="5" fill="#8c3040" />
              {bar(148, y + 8, 30, "#ffe1e5")}
            </g>
          </g>
        ))}
        <path className="play:animate-draw" style={after(0.8)} pathLength={1} d="M196 77h12v80h-12M208 117h12" fill="none" stroke="#d9596b" strokeWidth="2" />
        <g className="art play:animate-pop" style={after(1.5)}>
          <path d="M230 98h32v14a16 16 0 0 1-32 0zM243 128h6v10h-6zM236 138h20v5h-20z" fill="#ffc857" />
          <path d="M230 102h-7c0 10 3 14 9 15M262 102h7c0 10-3 14-9 15" fill="none" stroke="#ffc857" strokeWidth="3" />
        </g>
      </>
    ),
  },
  crediks: {
    background: "#7f9fc4",
    art: (
      <>
        <rect x="40" y="28" width="172" height="190" rx="12" fill="#f5f9ff" />
        {bar(58, 46, 64, "#1d3a5f", 8)}
        {[68, 94, 120, 146].map((y, i) => (
          <g key={y}>
            {bar(58, y + 6, [52, 66, 44, 58][i], "#a9bfdb")}
            {bar(166, y + 6, 30, i % 2 ? "#d9596b" : "#2f8f6b")}
            {bar(58, y + 20, 138, "#dde8f6", 2)}
          </g>
        ))}
        <path className="play:animate-draw" pathLength={1} d="M58 190l28-8 26 5 30-14 26 4 28-12" fill="none" stroke="#1d3a5f" strokeWidth="3" strokeLinecap="round" />
        {[176, 160, 144, 128].map((y, i) => (
          <g key={y} className="art play:animate-drop" style={after(i * 0.15)}>
            <rect x="228" y={y} width="56" height="16" rx="8" fill="#e0a92e" />
            <rect x="228" y={y} width="56" height="12" rx="6" fill="#ffd166" />
          </g>
        ))}
      </>
    ),
  },
  vaghaar: {
    background: "#a8b85a",
    art: (
      <>
        {[124, 160, 196].map((x, i) => (
          <path key={x} className="play:animate-draw" style={after(i * 0.2)} pathLength={1} d={`M${x} 84c-12-12 12-22 0-34s8-16 2-24`} fill="none" stroke="#f6fadf" strokeWidth="4" strokeLinecap="round" />
        ))}
        {[[112, 98], [136, 90], [160, 97], [184, 89], [208, 98]].map(([x, y], i) => (
          <circle key={x} className="art play:animate-pop" style={after(0.3 + i * 0.12)} cx={x} cy={y} r="5" fill={i % 2 ? "#c23b22" : "#f2b632"} />
        ))}
        <path d="M84 118H62a10 10 0 0 0 0 20h28M236 118h22a10 10 0 0 1 0 20h-28" fill="none" stroke="#2b2f14" strokeWidth="7" />
        <path d="M80 112h160c0 44-34 68-80 68s-80-24-80-68z" fill="#2b2f14" />
        <ellipse cx="160" cy="112" rx="80" ry="13" fill="#454b22" />
        <ellipse cx="160" cy="113" rx="68" ry="9" fill="#e58a2b" />
        {[130, 160, 190].map((x, i) => (
          <path key={x} className="art origin-bottom play:animate-grow" style={after(i * 0.1)} d={`M${x} 178c9 9 11 14 11 20a11 11 0 0 1-22 0c0-6 4-9 11-20z`} fill="#f0672e" />
        ))}
      </>
    ),
  },
  pradip: {
    background: "#e88fb4",
    art: (
      <>
        <rect x="58" y="34" width="204" height="184" rx="14" fill="#8a1f4d" />
        <rect x="68" y="44" width="184" height="174" rx="8" fill="#fff3e0" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 100 + (i % 3) * 60;
          const y = 84 + Math.floor(i / 3) * 70;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="27" fill="#f6d9b0" />
              <g className="art play:animate-pop" style={after(i * 0.12)}>
                {i % 2 ? (
                  <>
                    <circle cx={x} cy={y} r="18" fill="#ee9a2d" />
                    <circle cx={x} cy={y} r="4" fill="#5f8f3a" />
                  </>
                ) : (
                  <>
                    <path d={`M${x} ${y - 21}l17 21-17 21-17-21z`} fill="#fffdf6" stroke="#d9b98a" strokeWidth="2" />
                    <path d={`M${x} ${y - 9}l7 9-7 9-7-9z`} fill="#c9ced6" />
                  </>
                )}
              </g>
            </g>
          );
        })}
      </>
    ),
  },
};

export function ProjectCover({ id }: { id: Project["id"] }) {
  const { background, art } = covers[id];
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax meet" className="block h-56 w-full" style={{ background }} aria-hidden>
      {art}
    </svg>
  );
}
