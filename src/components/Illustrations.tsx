/**
 * Centralised SVG illustration components for the Minchi brand.
 * Design principles:
 *  - Line-first: hairline strokes and outlines instead of filled cards
 *  - One gradient accent per composition, everything else neutral
 *  - Motion as light: slow travelling pulses and gentle drifts, never busy
 */

const G = 'minchi-grad';

function Defs() {
  return (
    <defs>
      <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5C1A" />
        <stop offset="100%" stopColor="#FFCB01" />
      </linearGradient>
      <filter id="minchi-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#15162A" floodOpacity="0.07" />
      </filter>
    </defs>
  );
}

const fontBody = "'Inter', sans-serif";
const fontDisplay = "'Plus Jakarta Sans', sans-serif";

/* ============================================================
   ECOSYSTEM — Homepage
   One hub, two product halves: Minchi Operate (information)
   on the left, Minchi Business (operations) on the right.
   Hairline spokes, whisper-quiet labels, one slow comet.
   ============================================================ */
export function EcosystemIllustration({ className = '' }: { className?: string }) {
  const operateNodes = ['Records', 'Reports', 'Insights', 'Tax', 'Finance', 'Compliance'];
  const businessNodes = ['POS', 'Sales', 'Stock', 'Staff', 'Bills', 'Assets'];
  const cx = 260;
  const cy = 270;
  const r = 165;
  const hubR = 54;

  const renderHalf = (
    labels: string[],
    side: 'left' | 'right',
    accent: boolean
  ) => {
    const span = 140;
    return labels.map((label, i) => {
      const a = (-span / 2 + (span / (labels.length - 1)) * i) * Math.PI / 180;
      const dir = side === 'right' ? 1 : -1;
      const sin = Math.sin(a) * dir;
      const cos = Math.cos(a);
      const x = cx + r * sin;
      const y = cy - r * cos;
      const key = `${side}-${label}`;
      return (
        <g key={key}>
          <line
            x1={cx + (hubR + 12) * sin}
            y1={cy - (hubR + 12) * cos}
            x2={cx + (r - 12) * sin}
            y2={cy - (r - 12) * cos}
            stroke="#15162A"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          <circle cx={x} cy={y} r="5" fill="white" stroke="#15162A" strokeOpacity="0.25" strokeWidth="1.25" />
          <circle cx={x} cy={y} r="2.5" fill={accent ? `url(#${G})` : '#15162A'} fillOpacity={accent ? 1 : 0.4} />
          <text
            x={x}
            y={y + (cos >= 0 ? 26 : -18)}
            textAnchor="middle"
            fill="#6B7299"
            style={{ fontSize: '11.5px', fontWeight: 500, letterSpacing: '0.02em', fontFamily: fontBody }}
          >
            {label}
          </text>
        </g>
      );
    });
  };

  return (
    <svg viewBox="0 0 520 520" className={className} fill="none" role="img" aria-label="Minchi ecosystem — Minchi Operate and Minchi Business connected to a central platform">
      <Defs />

      {/* halo behind the hub */}
      <circle cx={cx} cy={cy} r={hubR + 26} fill={`url(#${G})`} opacity="0.08" className="animate-pulse-soft" />

      {/* structure rings */}
      <circle cx={cx} cy={cy} r={r} stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={r - 40} stroke="#15162A" strokeOpacity="0.04" strokeWidth="1" />

      {/* slow rotating comet arc */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
        <path
          d={describeArc(cx, cy, r + 22, -34, 34)}
          stroke={`url(#${G})`}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>

      {/* Operate half — left, gradient accents */}
      {renderHalf(operateNodes, 'left', true)}
      {/* Business half — right, navy dots */}
      {renderHalf(businessNodes, 'right', false)}

      {/* product legend */}
      <g>
        <circle cx="46" cy="40" r="4" fill={`url(#${G})`} />
        <text x="58" y="44" fill="#4A5079" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.16em', fontFamily: fontBody }}>OPERATE</text>
        <text x="58" y="60" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.16em', fontFamily: fontBody }}>INFORMATION</text>
      </g>
      <g>
        <circle cx="474" cy="40" r="4" fill="#15162A" fillOpacity="0.4" />
        <text x="462" y="44" textAnchor="end" fill="#4A5079" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.16em', fontFamily: fontBody }}>BUSINESS</text>
        <text x="462" y="60" textAnchor="end" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.16em', fontFamily: fontBody }}>OPERATIONS</text>
      </g>

      {/* centre hub */}
      <circle cx={cx} cy={cy} r={hubR} fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r={hubR + 8} fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />
      <image href="/Minchi_Logo.png" x={cx - 24} y={cy - 24} width="48" height="48" preserveAspectRatio="xMidYMid meet" />
    </svg>
  );
}

/* ============================================================
   INFO FLOW — Operate hero
   Three quiet source lines converge into one travelling
   light-pulse path that ends in an organised report.
   ============================================================ */
export function InfoFlowIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 360" className={className} fill="none" role="img" aria-label="Business information flowing from sources through Minchi Operate into organised reports">
      <Defs />

      {/* column labels */}
      <text x="70" y="40" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>SOURCES</text>
      <text x="556" y="40" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>ORGANISED</text>

      {/* source lines — three minimal document rows, no boxes */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(24, ${86 + i * 84})`}>
          <rect x="0" y={i * 8} width="10" height="10" rx="5" fill={`url(#${G})`} opacity={i === 1 ? 1 : 0.35} />
          <rect x="24" y={i * 8} width="88" height="5" rx="2.5" fill="#15162A" fillOpacity="0.28" />
          <rect x="24" y={i * 8 + 13} width="60" height="4" rx="2" fill="#15162A" fillOpacity="0.1" />
        </g>
      ))}

      {/* converging flow rail */}
      <path d="M130 96 C 300 96, 340 180, 470 180" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M130 180 C 300 180, 340 180, 470 180" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M130 264 C 300 264, 340 180, 470 180" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />

      {/* travelling light pulses */}
      {['M130 96 C 300 96, 340 180, 470 180', 'M130 180 C 300 180, 340 180, 470 180', 'M130 264 C 300 264, 340 180, 470 180'].map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={`url(#${G})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="18 400"
          className="animate-flow-comet"
          style={{ animationDelay: `${i * 1.1}s` }}
        />
      ))}

      {/* central Minchi pill */}
      <g transform="translate(470, 148)">
        <circle cx="-32" cy="32" r="52" fill={`url(#${G})`} opacity="0.08" />
        <rect width="128" height="64" rx="32" fill="#15162A" filter="url(#minchi-soft)" />
        <image href="/Minchi_Logo.png" x="16" y="16" width="32" height="32" preserveAspectRatio="xMidYMid meet" />
        <text x="60" y="34" fill="white" style={{ fontSize: '13px', fontWeight: 700, fontFamily: fontDisplay }}>MINCHI</text>
        <text x="60" y="48" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.2em', fontFamily: fontBody }}>OPERATE</text>
      </g>

      {/* output report — single outline card with gradient spine */}
      <g transform="translate(492, 258)" className="animate-float-slow">
        <rect width="112" height="74" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <rect x="14" y="14" width="6" height="46" rx="3" fill={`url(#${G})`} />
        <rect x="30" y="16" width="56" height="5" rx="2.5" fill="#15162A" fillOpacity="0.3" />
        <rect x="30" y="29" width="42" height="4" rx="2" fill="#15162A" fillOpacity="0.1" />
        <rect x="30" y="41" width="52" height="4" rx="2" fill="#15162A" fillOpacity="0.1" />
        <rect x="30" y="53" width="34" height="4" rx="2" fill="#15162A" fillOpacity="0.06" />
      </g>
      <path d="M534 212 C 534 228, 534 234, 534 254" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M534 212 C 534 228, 534 234, 534 254" stroke={`url(#${G})`} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="14 40" className="animate-flow-comet" />
    </svg>
  );
}

/* ============================================================
   FOUR-STAGE PROCESS — Operate
   A quiet progress rail with one comet sweeping through
   numbered stages.
   ============================================================ */
export function ProcessFourStage({ className = '' }: { className?: string }) {
  const stages = [
    { num: '01', label: 'Gather' },
    { num: '02', label: 'Extract' },
    { num: '03', label: 'Process' },
    { num: '04', label: 'Report' },
  ];
  const spacing = 200;
  const startX = 100;
  const y = 80;

  return (
    <svg viewBox="0 0 900 200" className={className} fill="none" role="img" aria-label="Four-stage process: Gather, Extract, Process, Report">
      <Defs />

      {/* base rail */}
      <line x1={startX} y1={y} x2={startX + spacing * 3} y2={y} stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" />
      {/* comet sweeping the rail */}
      <line
        x1={startX}
        y1={y}
        x2={startX + spacing * 3}
        y2={y}
        stroke={`url(#${G})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="40 560"
        className="animate-flow-comet"
        opacity="0.8"
      />

      {stages.map((s, i) => {
        const x = startX + i * spacing;
        const active = i === 0;
        return (
          <g key={s.num} transform={`translate(${x}, ${y})`}>
            <circle r="30" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />
            {active && <circle r="36" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />}
            <text textAnchor="middle" y="6" fill={active ? '#FF5C1A' : '#15162A'} style={{ fontSize: '15px', fontWeight: 700, fontFamily: fontDisplay }}>{s.num}</text>
            <text textAnchor="middle" y="62" fill="#4A5079" style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.01em', fontFamily: fontDisplay }}>{s.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ============================================================
   NETWORK — Operate page
   Three quiet columns joined by converging hairlines with
   travelling pulses; the hub is a single navy card.
   ============================================================ */
export function NetworkIllustration({ className = '' }: { className?: string }) {
  const colLeft = [
    { y: 80, label: 'Business owners' },
    { y: 130, label: 'Directors' },
    { y: 180, label: 'Managers' },
  ];
  const colRightTop = [
    { y: 50, label: 'Employees' },
    { y: 100, label: 'Supervisors' },
  ];
  const colRightBot = [
    { y: 160, label: 'Accountants' },
    { y: 210, label: 'Auditors' },
    { y: 260, label: 'Tax consultants' },
    { y: 310, label: 'Lawyers' },
  ];

  const leftX = 40;
  const rightX = 540;
  const centreX = 270;
  const centreY = 165;

  const Node = ({ y, label, accent = false }: { y: number; label: string; accent?: boolean }) => (
    <g transform={`translate(0, ${y})`}>
      <rect width="160" height="32" rx="16" fill="white" stroke={accent ? `url(#${G})` : '#15162A'} strokeOpacity={accent ? 0.45 : 0.12} strokeWidth="1.25" filter="url(#minchi-soft)" />
      <circle cx="16" cy="16" r="5" fill={accent ? `url(#${G})` : '#15162A'} fillOpacity={accent ? 1 : 0.15} />
      <text x="32" y="20" fill="#2E3454" style={{ fontSize: '12px', fontWeight: 500, fontFamily: fontBody }}>{label}</text>
    </g>
  );

  return (
    <svg viewBox="0 0 700 360" className={className} fill="none" role="img" aria-label="Minchi Operate connects business management, internal team, and external professionals">
      <Defs />

      {/* left connectors + pulses */}
      {colLeft.map((n, i) => (
        <g key={`l${i}`}>
          <line x1={leftX + 160} y1={n.y + 16} x2={centreX} y2={centreY} stroke="#15162A" strokeOpacity="0.09" strokeWidth="1.25" />
          <line
            x1={leftX + 160} y1={n.y + 16} x2={centreX} y2={centreY}
            stroke={`url(#${G})`} strokeWidth="2.25" strokeLinecap="round"
            strokeDasharray="12 200" className="animate-flow-comet"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        </g>
      ))}
      {/* right connectors + pulses */}
      {[...colRightTop, ...colRightBot].map((n, i) => (
        <g key={`r${i}`}>
          <line x1={rightX} y1={n.y + 16} x2={centreX + 160} y2={centreY} stroke="#15162A" strokeOpacity="0.09" strokeWidth="1.25" />
          <line
            x1={rightX} y1={n.y + 16} x2={centreX + 160} y2={centreY}
            stroke={`url(#${G})`} strokeWidth="2.25" strokeLinecap="round"
            strokeDasharray="12 200" className="animate-flow-comet"
            style={{ animationDelay: `${0.4 + i * 0.7}s` }}
          />
        </g>
      ))}

      {/* left column */}
      <text x={leftX + 80} y="40" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>MANAGEMENT</text>
      {colLeft.map((n, i) => (
        <g key={i} transform={`translate(${leftX}, 0)`}>
          <Node y={n.y} label={n.label} />
        </g>
      ))}

      {/* centre hub */}
      <g transform={`translate(${centreX}, ${centreY - 40})`}>
        <circle cx="80" cy="40" r="72" fill={`url(#${G})`} opacity="0.07" />
        <rect width="160" height="80" rx="20" fill="#15162A" filter="url(#minchi-soft)" />
        <image href="/Minchi_Logo.png" x="18" y="18" width="36" height="36" preserveAspectRatio="xMidYMid meet" />
        <text x="70" y="38" fill="white" style={{ fontSize: '13px', fontWeight: 700, fontFamily: fontDisplay }}>MINCHI</text>
        <text x="70" y="54" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.2em', fontFamily: fontBody }}>OPERATE</text>
      </g>

      {/* right columns */}
      <text x={rightX + 80} y="22" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>INTERNAL TEAM</text>
      {colRightTop.map((n, i) => (
        <g key={`rt${i}`} transform={`translate(${rightX}, 0)`}>
          <Node y={n.y} label={n.label} />
        </g>
      ))}
      <text x={rightX + 80} y="132" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>PROFESSIONAL NETWORK</text>
      {colRightBot.map((n, i) => (
        <g key={`rb${i}`} transform={`translate(${rightX}, 0)`}>
          <Node y={n.y} label={n.label} accent />
        </g>
      ))}
    </svg>
  );
}

/* ============================================================
   DEVICE MOCKUP — Business + Home
   A light, line-drawn laptop with a calm dashboard,
   tablet and phone tucked behind. One animated chart line.
   ============================================================ */
export function DeviceMockup({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 580 400" className={className} fill="none" role="img" aria-label="Minchi Business application shown on laptop, tablet, and mobile">
      <Defs />

      {/* laptop */}
      <g transform="translate(20, 50)">
        <rect width="400" height="260" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />

        {/* top bar */}
        <circle cx="22" cy="20" r="3.5" fill="#15162A" fillOpacity="0.15" />
        <circle cx="34" cy="20" r="3.5" fill="#15162A" fillOpacity="0.15" />
        <circle cx="46" cy="20" r="3.5" fill="#15162A" fillOpacity="0.15" />
        <line x1="0" y1="38" x2="400" y2="38" stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />

        {/* sidebar — quiet text list, no dark block */}
        {['Sales', 'Stock', 'Bills', 'Staff', 'Assets'].map((label, i) => (
          <g key={label}>
            {i === 0 && <rect x="8" y="48" width="64" height="20" rx="10" fill="#15162A" fillOpacity="0.05" />}
            <circle cx="20" cy={58 + i * 30} r="2.5" fill={i === 0 ? `url(#${G})` : '#15162A'} fillOpacity={i === 0 ? 1 : 0.2} />
            <text x="30" y={61 + i * 30} fill={i === 0 ? '#15162A' : '#9BA1BA'} style={{ fontSize: '8px', fontWeight: i === 0 ? 600 : 500, fontFamily: fontBody }}>{label}</text>
          </g>
        ))}

        {/* KPI cards */}
        <g>
          <rect x="88" y="50" width="140" height="54" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <rect x="100" y="62" width="46" height="4" rx="2" fill="#15162A" fillOpacity="0.15" />
          <text x="100" y="90" fill="#15162A" style={{ fontSize: '17px', fontWeight: 700, fontFamily: fontDisplay }}>€12.4k</text>
          <rect x="158" y="76" width="52" height="15" rx="7.5" fill={`url(#${G})`} opacity="0.12" />
          <text x="184" y="87" textAnchor="middle" fill="#FF5C1A" style={{ fontSize: '8px', fontWeight: 700, fontFamily: fontBody }}>+8%</text>
        </g>
        <g>
          <rect x="238" y="50" width="146" height="54" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <rect x="250" y="62" width="50" height="4" rx="2" fill="#15162A" fillOpacity="0.15" />
          <text x="250" y="90" fill="#15162A" style={{ fontSize: '17px', fontWeight: 700, fontFamily: fontDisplay }}>342</text>
          <text x="290" y="90" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, fontFamily: fontBody }}>orders today</text>
        </g>

        {/* area chart with travelling pulse */}
        <g>
          <rect x="88" y="114" width="140" height="92" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <path d="M100 188 L120 170 L140 178 L160 152 L180 160 L200 138 L218 146 L218 196 L100 196 Z" fill={`url(#${G})`} opacity="0.06" />
          <path d="M100 188 L120 170 L140 178 L160 152 L180 160 L200 138 L218 146" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M100 188 L120 170 L140 178 L160 152 L180 160 L200 138 L218 146"
            stroke={`url(#${G})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="26 240"
            className="animate-flow-comet"
          />
        </g>

        {/* bar chart — quiet bars, one accent */}
        <g>
          <rect x="238" y="114" width="146" height="92" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          {[34, 52, 44, 66, 58, 76].map((h, i) => (
            <rect key={i} x={252 + i * 21} y={198 - h} width="12" height={h} rx="6" fill={i === 5 ? `url(#${G})` : '#15162A'} fillOpacity={i === 5 ? 1 : 0.1} />
          ))}
        </g>

        {/* list rows */}
        <g>
          <rect x="88" y="216" width="296" height="30" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <circle cx="104" cy="231" r="5" fill={`url(#${G})`} opacity="0.8" />
          <rect x="118" y="227" width="90" height="4" rx="2" fill="#15162A" fillOpacity="0.18" />
          <rect x="330" y="227" width="40" height="4" rx="2" fill="#15162A" fillOpacity="0.08" />
        </g>
      </g>

      {/* laptop base */}
      <rect x="4" y="312" width="432" height="8" rx="4" fill="#15162A" fillOpacity="0.08" />

      {/* tablet — tucked behind, gentle drift */}
      <g transform="translate(408, 168)" className="animate-float-slow">
        <rect width="112" height="150" rx="12" fill="#15162A" filter="url(#minchi-soft)" />
        <rect x="6" y="6" width="100" height="138" rx="8" fill="white" />
        <rect x="16" y="18" width="56" height="5" rx="2.5" fill={`url(#${G})`} />
        <rect x="16" y="30" width="36" height="4" rx="2" fill="#15162A" fillOpacity="0.12" />
        <path d="M20 76 L30 62 L40 70 L50 52 L60 60 L70 46 L80 54 L90 60" stroke={`url(#${G})`} strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="16" y={94 + i * 17} width="80" height="11" rx="5.5" fill="#15162A" fillOpacity="0.05" />
            <rect x="22" y={98 + i * 17} width={48 - i * 12} height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
          </g>
        ))}
      </g>

      {/* phone — smallest, slowest */}
      <g transform="translate(492, 252)" className="animate-float-slow" style={{ animationDelay: '1.4s' }}>
        <rect width="66" height="120" rx="12" fill="#15162A" filter="url(#minchi-soft)" />
        <rect x="5" y="5" width="56" height="110" rx="8" fill="white" />
        <rect x="12" y="14" width="34" height="4" rx="2" fill={`url(#${G})`} />
        <rect x="12" y="24" width="22" height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
        <rect x="12" y="34" width="42" height="24" rx="6" fill={`url(#${G})`} opacity="0.08" />
        <path d="M17 54 L25 44 L33 49 L41 40 L49 46" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x="12" y={66 + i * 16} width="42" height="11" rx="5.5" fill="#15162A" fillOpacity="0.05" />
            <rect x="17" y={70 + i * 16} width={28 - i * 8} height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
          </g>
        ))}
        <rect x="12" y="98" width="42" height="12" rx="6" fill="#15162A" />
        <rect x="20" y="103" width="26" height="2.5" rx="1.25" fill={`url(#${G})`} />
      </g>
    </svg>
  );
}

/* ============================================================
   ABOUT — people and platform
   Four quiet person nodes on one orbit ring, slow orbiting
   dot, hub at centre.
   ============================================================ */
export function AboutIllustration({ className = '' }: { className?: string }) {
  const people = [
    { x: 90, y: 90 },
    { x: 410, y: 90 },
    { x: 90, y: 270 },
    { x: 410, y: 270 },
  ];
  const cx = 250;
  const cy = 180;

  return (
    <svg viewBox="0 0 500 360" className={className} fill="none" role="img" aria-label="People, business information, and technology working together through Minchi">
      <Defs />

      {/* halo + orbit ring */}
      <circle cx={cx} cy={cy} r="66" fill={`url(#${G})`} opacity="0.07" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="166" stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="130" stroke="#15162A" strokeOpacity="0.04" strokeWidth="1" />

      {/* slow orbiting comet */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slower">
        <path d={describeArc(cx, cy, 166, -40, 40)} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      {/* hairlines to people */}
      {people.map((p, i) => (
        <line key={i} x1={p.x} y1={p.y} x2={cx} y2={cy} stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />
      ))}

      {/* person nodes */}
      {people.map((p, i) => (
        <g key={i} transform={`translate(${p.x}, ${p.y})`}>
          <circle r="30" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle r="8" cy="-5" fill="#15162A" fillOpacity="0.14" />
          <path d="M-12 14 a12 12 0 0 1 24 0" fill="#15162A" fillOpacity="0.14" />
        </g>
      ))}

      {/* centre hub */}
      <circle cx={cx} cy={cy} r="46" fill="white" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="54" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.45" />
      <image href="/Minchi_Logo.png" x={cx - 24} y={cy - 24} width="48" height="48" preserveAspectRatio="xMidYMid meet" />

      {/* floating data chip */}
      <g transform="translate(168, 18)" className="animate-float-slow">
        <rect width="72" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill={`url(#${G})`} />
        <rect x="28" y="13" width="34" height="4" rx="2" fill="#15162A" fillOpacity="0.2" />
      </g>
      <g transform="translate(262, 302)" className="animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <rect width="72" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill="#15162A" fillOpacity="0.2" />
        <rect x="28" y="13" width="34" height="4" rx="2" fill="#15162A" fillOpacity="0.2" />
      </g>
    </svg>
  );
}

/* ============================================================
   CONTACT — a single envelope, drawn in hairlines
   ============================================================ */
export function ContactIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 280" className={className} fill="none" role="img" aria-label="Get in touch with Minchi">
      <Defs />
      <circle cx="200" cy="140" r="104" stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />
      <g className="animate-float-slow">
        <rect x="116" y="86" width="168" height="112" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <path d="M126 98 l74 56 l74 -56" stroke={`url(#${G})`} strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="296" cy="88" r="12" fill="white" stroke={`url(#${G})`} strokeWidth="1.75" />
      <circle cx="296" cy="88" r="4" fill={`url(#${G})`} />
      <g transform="translate(92, 208)" className="animate-float-slow" style={{ animationDelay: '1s' }}>
        <circle r="16" fill="#15162A" filter="url(#minchi-soft)" />
        <path d="M-5.5 -1 l3.5 3.5 l7.5 -8" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}

/* ---- helper: SVG arc path ---- */
function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}
