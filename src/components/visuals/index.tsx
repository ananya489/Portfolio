import type { VisualKey } from "@/types";

const base = "h-full w-full";
const A = "rgb(var(--accent))";
const F = "rgb(var(--fg))";
const M = "rgb(var(--muted))";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" className={base} aria-hidden>
      {children}
    </svg>
  );
}

function FaithfulMed() {
  const dense = [40, 78, 116, 154, 192, 230];
  return (
    <Frame>
      {dense.map((y, i) => (
        <g key={y}>
          <circle cx="42" cy={y} r="5" fill={A} opacity={0.4 + (i % 3) * 0.2} />
          <path d={`M48 ${y} C 120 ${y}, 130 130, 190 130`} stroke={A} strokeWidth="1" fill="none" opacity="0.35" className="flow" />
        </g>
      ))}
      {[58, 98, 138, 178, 218].map((y, i) => (
        <g key={y}>
          <rect x="30" y={y - 3} width={18 + (i % 3) * 8} height="6" rx="3" fill={F} opacity="0.3" transform="translate(48 0)" />
          <path d={`M110 ${y} C 150 ${y}, 150 130, 190 130`} stroke={F} strokeWidth="1" fill="none" opacity="0.2" />
        </g>
      ))}
      <g className="transition-transform duration-500 group-hover:scale-110" style={{ transformOrigin: "200px 130px" }}>
        <circle cx="200" cy="130" r="26" fill="none" stroke={A} strokeWidth="1.2" />
        <circle cx="200" cy="130" r="14" fill={A} opacity="0.9" />
        <text x="200" y="134" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="rgb(var(--accent-ink))">RRF</text>
      </g>
      {[84, 130, 176].map((y, i) => (
        <g key={y}>
          <path d={`M226 130 C 260 130, 262 ${y}, 290 ${y}`} stroke={A} strokeWidth="1" fill="none" opacity="0.5" strokeDasharray={i === 2 ? "3 4" : undefined} />
          <rect x="290" y={y - 12} width="84" height="24" rx="12" fill="none" stroke={i === 2 ? M : A} strokeWidth="1" strokeDasharray={i === 2 ? "3 3" : undefined} />
          <rect x="300" y={y - 3} width={i === 1 ? 44 : 56} height="6" rx="3" fill={i === 2 ? M : F} opacity="0.5" />
        </g>
      ))}
    </Frame>
  );
}

function Bhoomi() {
  return (
    <Frame>
      <g className="transition-transform duration-500 group-hover:-translate-y-1">
        <rect x="36" y="30" width="150" height="196" rx="8" fill="none" stroke={F} opacity="0.35" />
        {[56, 74, 92, 110].map((y, i) => (
          <rect key={y} x="52" y={y} width={118 - i * 14} height="5" rx="2.5" fill={F} opacity="0.25" />
        ))}
        <rect x="48" y="128" width="126" height="22" rx="4" fill={A} opacity="0.14" stroke={A} />
        <text x="56" y="143" fontSize="9" fontFamily="monospace" fill={A}>khasra · 0.94</text>
        <rect x="48" y="158" width="126" height="22" rx="4" fill="none" stroke={F} opacity="0.25" />
        <text x="56" y="173" fontSize="9" fontFamily="monospace" fill={M}>khata · 0.61 ⟶ review</text>
        {[196, 208].map((y) => (
          <rect key={y} x="52" y={y} width="90" height="4" rx="2" fill={F} opacity="0.18" />
        ))}
      </g>
      <path d="M190 128 H 232" stroke={A} strokeWidth="1.2" className="flow" fill="none" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="238" y={44 + i * 64} width="128" height="46" rx="6" fill="rgb(var(--surface))" stroke={i === 2 ? A : F} strokeOpacity={i === 2 ? 1 : 0.3} />
          <text x="250" y={64 + i * 64} fontSize="9" fontFamily="monospace" fill={M}>prev: {["0000", "a3f9", "7c1e"][i]}…</text>
          <text x="250" y={80 + i * 64} fontSize="9" fontFamily="monospace" fill={i === 2 ? A : F}>hash: {["a3f9", "7c1e", "e08b"][i]}…</text>
          {i < 2 && <path d={`M302 ${90 + i * 64} V ${108 + i * 64}`} stroke={A} strokeWidth="1" />}
        </g>
      ))}
    </Frame>
  );
}

function Rag() {
  return (
    <Frame>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} className="transition-transform duration-500" style={{ transform: `translate(${i * 6}px, ${i * 4}px)` }}>
          <rect x="32" y={36 + i * 30} width="110" height="40" rx="6" fill="rgb(var(--surface))" stroke={F} strokeOpacity="0.28" />
          <rect x="44" y={48 + i * 30} width={70 - i * 6} height="4" rx="2" fill={F} opacity="0.3" />
          <rect x="44" y={58 + i * 30} width={52 + (i % 2) * 18} height="4" rx="2" fill={F} opacity="0.18" />
        </g>
      ))}
      <path d="M180 70 L 236 118 V 142 L 180 190" fill="none" stroke={A} strokeWidth="1" opacity="0.6" />
      <circle cx="262" cy="130" r="26" fill="none" stroke={A} />
      <circle cx="262" cy="130" r="8" fill={A} className="ping" />
      <path d="M288 130 H 322" stroke={A} className="flow" fill="none" />
      <rect x="322" y="82" width="64" height="96" rx="8" fill="none" stroke={F} strokeOpacity="0.4" />
      {[98, 116, 134].map((y) => (
        <rect key={y} x="332" y={y} width="44" height="4" rx="2" fill={F} opacity="0.3" />
      ))}
      <text x="332" y="166" fontSize="9" fontFamily="monospace" fill={A}>[1] [2]</text>
    </Frame>
  );
}

function Euron() {
  return (
    <Frame>
      {[28, 52, 78, 106].map((r, i) => (
        <circle key={r} cx="200" cy="130" r={r} fill="none" stroke={A} strokeOpacity={0.5 - i * 0.1} className="transition-transform duration-700 group-hover:scale-110" style={{ transformOrigin: "200px 130px" }} />
      ))}
      <path d="M40 130 C 70 90, 90 170, 120 130 S 170 90, 200 130 S 250 170, 280 130 S 330 90, 360 130" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="1.4" />
      <circle cx="200" cy="130" r="5" fill={A} />
      {[["sadness 0.71", 56, 52], ["stress: high", 250, 194]].map(([t, x, y]) => (
        <g key={t as string}>
          <rect x={x as number} y={y as number} width="94" height="24" rx="12" fill="rgb(var(--surface))" stroke={A} />
          <text x={(x as number) + 47} y={(y as number) + 15} textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={A}>{t}</text>
        </g>
      ))}
    </Frame>
  );
}

function FastApi() {
  const rows = [
    ["GET", "/view"],
    ["GET", "/patient/{id}"],
    ["GET", "/sort"],
    ["POST", "/create"],
  ];
  return (
    <Frame>
      <rect x="40" y="36" width="320" height="188" rx="10" fill="rgb(var(--surface))" stroke={F} strokeOpacity="0.25" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={58 + i * 14} cy="52" r="3.5" fill={F} opacity="0.25" />
      ))}
      {rows.map(([m, p], i) => (
        <g key={p}>
          <rect x="56" y={72 + i * 28} width="48" height="18" rx="4" fill={m === "POST" ? A : "none"} stroke={A} strokeOpacity="0.7" />
          <text x="80" y={85 + i * 28} textAnchor="middle" fontSize="9" fontFamily="monospace" fill={m === "POST" ? "rgb(var(--accent-ink))" : A}>{m}</text>
          <text x="116" y={85 + i * 28} fontSize="11" fontFamily="monospace" fill={F}>{p}</text>
        </g>
      ))}
      <text x="56" y="204" fontSize="10" fontFamily="monospace" fill={M}>{"{ \"bmi\": 22.4, \"verdict\": \"Normal\" }"}</text>
    </Frame>
  );
}

function EvalGuard() {
  const base = [62, 70, 58, 74, 66, 71];
  const cand = [66, 73, 41, 77, 69, 72];
  return (
    <Frame>
      <text x="40" y="38" fontSize="9" fontFamily="monospace" fill={M}>baseline vs candidate · llm_judge</text>
      <path d="M40 206 H 360" stroke={F} strokeOpacity="0.25" />
      <path d="M40 92 H 360" stroke={A} strokeOpacity="0.5" strokeDasharray="3 4" />
      <text x="362" y="88" textAnchor="end" fontSize="8.5" fontFamily="monospace" fill={A}>gate 0.60</text>
      {base.map((b, i) => {
        const x = 52 + i * 52;
        const c = cand[i];
        const drop = c < b - 10;
        return (
          <g key={i} className="transition-transform duration-500 group-hover:-translate-y-1">
            <rect x={x} y={206 - b * 1.6} width="16" height={b * 1.6} rx="3" fill={F} opacity="0.22" />
            <rect x={x + 19} y={206 - c * 1.6} width="16" height={c * 1.6} rx="3" fill={drop ? "rgb(var(--warn))" : A} opacity={drop ? 0.9 : 0.85} />
          </g>
        );
      })}
      <g>
        <rect x="134" y="44" width="112" height="22" rx="11" fill="rgb(var(--surface))" stroke="rgb(var(--warn))" />
        <text x="190" y="59" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="rgb(var(--warn))">regression · major</text>
      </g>
      <text x="40" y="226" fontSize="9" fontFamily="monospace" fill={M}>EM · F1 · cosine · judge</text>
      <text x="360" y="226" textAnchor="end" fontSize="9" fontFamily="monospace" fill={A}>gate: FAIL</text>
    </Frame>
  );
}

function Kestrel() {
  const pts = [
    [60, 196], [84, 180], [100, 188], [124, 170], [150, 176], [172, 150], [196, 160], [214, 128],
    [238, 136], [262, 104], [284, 112], [306, 80], [330, 70], [346, 58],
  ];
  return (
    <Frame>
      <path d="M40 210 H 360 M40 40 V 210" stroke={F} strokeOpacity="0.25" />
      <rect x="290" y="40" width="70" height="170" fill={A} opacity="0.08" />
      <text x="325" y="34" textAnchor="middle" fontSize="9" fontFamily="monospace" fill={A}>top 40</text>
      <path d="M40 210 C 120 150, 200 110, 360 50" fill="none" stroke={A} strokeWidth="1.2" className="flow" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i > 10 ? 4.5 : 3} fill={i > 10 ? A : F} opacity={i > 10 ? 1 : 0.35} />
      ))}
      <text x="48" y="56" fontSize="9" fontFamily="monospace" fill={M}>fraud score ↑</text>
      <text x="48" y="226" fontSize="9" fontFamily="monospace" fill={M}>AUC 0.892 · time-split</text>
    </Frame>
  );
}

const map: Record<VisualKey, () => JSX.Element> = {
  evalguard: EvalGuard,
  kestrel: Kestrel,
  faithfulmed: FaithfulMed,
  bhoomi: Bhoomi,
  rag: Rag,
  euron: Euron,
  fastapi: FastApi,
};

export function ProjectVisual({ name }: { name: VisualKey }) {
  const C = map[name];
  return <C />;
}
