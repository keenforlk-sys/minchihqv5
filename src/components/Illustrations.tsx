/**
 * Centralised SVG illustration components for the Minchi brand.
 * Design principles:
 *  - Few, deliberate elements with generous breathing room
 *  - Strong geometric composition with clear focal points
 *  - Navy for structure, gradient reserved for a single accent
 *  - Subtle, purposeful motion only
 */

const G = 'minchi-grad';

function Grad() {
  return (
    <defs>
      <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5C1A" />
        <stop offset="100%" stopColor="#FFCB01" />
      </linearGradient>
    </defs>
  );
}

const fontBody = "'Inter', sans-serif";
const fontDisplay = "'Plus Jakarta Sans', sans-serif";

/* ============================================================
   ECOSYSTEM — Homepage
   A clean hub-and-spoke: navy centre, thin radial connectors,
   small labelled nodes. Single rotating dashed outer ring.
   ============================================================ */
export function EcosystemIllustration({ className = '' }: { className?: string }) {
  const nodes = [
    { label: 'Income', angle: -90 },
    { label: 'Expense', angle: -45 },
    { label: 'Stock', angle: 0 },
    { label: 'Staff', angle: 45 },
    { label: 'Assets', angle: 90 },
    { label: 'Finance', angle: 135 },
    { label: 'Tax', angle: 180 },
    { label: 'Reports', angle: -135 },
  ];
  const cx = 260;
  const cy = 260;
  const r = 180;
  const nodeR = 28;

  return (
    <svg viewBox="0 0 520 520" className={className} fill="none" role="img" aria-label="Minchi ecosystem — business activities connected to a central platform">
      <Grad />

      {/* faint static ring */}
      <circle cx={cx} cy={cy} r={r} stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />

      {/* slow rotating accent arc — only 60° segment, not full circle */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
        <path
          d={describeArc(cx, cy, r + 16, -30, 30)}
          stroke={`url(#${G})`}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
      </g>

      {/* radial connectors — from hub edge to node edge */}
      {nodes.map((n, i) => {
        const rad = (n.angle * Math.PI) / 180;
        const hubEdge = 56;
        const nodeEdge = r - nodeR;
        return (
          <line
            key={i}
            x1={cx + hubEdge * Math.cos(rad)}
            y1={cy + hubEdge * Math.sin(rad)}
            x2={cx + nodeEdge * Math.cos(rad)}
            y2={cy + nodeEdge * Math.sin(rad)}
            stroke="#15162A"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
        );
      })}

      {/* nodes */}
      {nodes.map((n, i) => {
        const rad = (n.angle * Math.PI) / 180;
        const x = cx + r * Math.cos(rad);
        const y = cy + r * Math.sin(rad);
        const labelY = y + (Math.sin(rad) > 0.3 ? nodeR + 18 : Math.sin(rad) < -0.3 ? -nodeR - 10 : nodeR + 18);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={nodeR} fill="white" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
            <circle cx={x} cy={y} r="3.5" fill={`url(#${G})`} />
            <text
              x={x}
              y={labelY}
              textAnchor="middle"
              fill="#4A5079"
              style={{ fontSize: '12px', fontWeight: 500, fontFamily: fontBody }}
            >
              {n.label}
            </text>
          </g>
        );
      })}

      {/* centre hub */}
      <circle cx={cx} cy={cy} r="56" fill="#15162A" />
      <circle cx={cx} cy={cy} r="56" fill="none" stroke={`url(#${G})`} strokeWidth="2" opacity="0.6" />
      <image href="/Minchi_Logo.png" x={cx - 22} y={cy - 22} width="44" height="44" preserveAspectRatio="xMidYMid meet" />
    </svg>
  );
}

/* ============================================================
   INFO FLOW — Operate hero
   Left: 3 stacked document sources. Centre: soft funnel.
   Right: single organised report card. One flowing path.
   ============================================================ */
export function InfoFlowIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 360" className={className} fill="none" role="img" aria-label="Business information flowing from sources through Minchi Operate into organised reports">
      <Grad />

      {/* column labels */}
      <text x="70" y="34" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>SOURCES</text>
      <text x="560" y="34" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>ORGANISED</text>

      {/* source documents — 3 clean cards */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(30, ${70 + i * 88})`}>
          <rect width="90" height="64" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" />
          <rect x="12" y="14" width="34" height="3" rx="1.5" fill="#15162A" fillOpacity="0.2" />
          <rect x="12" y="24" width="66" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.08" />
          <rect x="12" y="32" width="54" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.08" />
          <rect x="12" y="44" width="20" height="10" rx="2" fill={`url(#${G})`} opacity="0.85" />
        </g>
      ))}

      {/* single converging flow path */}
      {[102, 190, 278].map((y, i) => (
        <path
          key={i}
          d={`M120 ${y} C 240 ${y}, 360 180, 440 180`}
          stroke="#15162A"
          strokeOpacity="0.12"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          className="animate-flow-dash"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}

      {/* central Minchi pill */}
      <g transform="translate(440, 148)">
        <rect width="120" height="64" rx="32" fill="#15162A" />
        <image href="/Minchi_Logo.png" x="16" y="16" width="32" height="32" preserveAspectRatio="xMidYMid meet" />
        <text x="68" y="34" fill="white" style={{ fontSize: '13px', fontWeight: 700, fontFamily: fontDisplay }}>MINCHI</text>
        <text x="68" y="48" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.18em', fontFamily: fontBody }}>OPERATE</text>
      </g>

      {/* output report — single clean card below */}
      <g transform="translate(455, 250)" className="animate-float-slow">
        <rect width="90" height="68" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" />
        <rect x="12" y="12" width="50" height="4" rx="2" fill={`url(#${G})`} />
        <rect x="12" y="24" width="66" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.1" />
        <rect x="12" y="32" width="54" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.08" />
        <rect x="12" y="40" width="60" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.08" />
        <rect x="12" y="48" width="40" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.08" />
      </g>
      <path d="M500 212 C 500 230, 500 235, 500 248" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="6 6" className="animate-flow-dash" />
    </svg>
  );
}

/* ============================================================
   FOUR-STAGE PROCESS — Operate
   Horizontal timeline: 4 numbered circles on a single line,
   clean labels below. Gradient flows along the connecting line.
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

  return (
    <svg viewBox="0 0 900 200" className={className} fill="none" role="img" aria-label="Four-stage process: Gather, Extract, Process, Report">
      <Grad />

      {/* base line */}
      <line x1={startX} y1="80" x2={startX + spacing * 3} y2="80" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
      {/* gradient progress line */}
      <line x1={startX} y1="80" x2={startX + spacing * 3} y2="80" stroke={`url(#${G})`} strokeWidth="2" strokeDasharray="5 7" className="animate-flow-dash" opacity="0.5" />

      {stages.map((s, i) => {
        const x = startX + i * spacing;
        return (
          <g key={s.num} transform={`translate(${x}, 80)`}>
            <circle r="32" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" />
            <text textAnchor="middle" y="6" fill="#15162A" style={{ fontSize: '16px', fontWeight: 700, fontFamily: fontDisplay }}>{s.num}</text>
            <text textAnchor="middle" y="60" fill="#15162A" style={{ fontSize: '15px', fontWeight: 600, fontFamily: fontDisplay }}>{s.label}</text>
            {i === 0 && (
              <circle r="4" fill={`url(#${G})`} transform="translate(0,-32)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ============================================================
   NETWORK — Operate page
   Three clean columns (Management | Minchi | Team + Professionals)
   connected by simple converging lines. No pill overcrowding.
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

  return (
    <svg viewBox="0 0 700 360" className={className} fill="none" role="img" aria-label="Minchi Operate connects business management, internal team, and external professionals">
      <Grad />

      {/* left connectors */}
      {colLeft.map((n, i) => (
        <line key={i} x1={leftX + 160} y1={n.y + 16} x2={centreX} y2={centreY} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="4 5" className="animate-flow-dash" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
      {/* right connectors */}
      {[...colRightTop, ...colRightBot].map((n, i) => (
        <line key={i} x1={rightX} y1={n.y + 16} x2={centreX + 160} y2={centreY} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="4 5" className="animate-flow-dash" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}

      {/* left nodes */}
      <text x={leftX + 80} y="40" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.16em', fontFamily: fontBody }}>MANAGEMENT</text>
      {colLeft.map((n, i) => (
        <g key={i} transform={`translate(${leftX}, ${n.y})`}>
          <rect width="160" height="32" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" />
          <circle cx="16" cy="16" r="6" fill="#15162A" fillOpacity="0.12" />
          <text x="32" y="20" fill="#2E3454" style={{ fontSize: '12px', fontWeight: 500, fontFamily: fontBody }}>{n.label}</text>
        </g>
      ))}

      {/* centre hub */}
      <g transform={`translate(${centreX}, ${centreY - 40})`}>
        <rect width="160" height="80" rx="16" fill="#15162A" />
        <image href="/Minchi_Logo.png" x="18" y="18" width="36" height="36" preserveAspectRatio="xMidYMid meet" />
        <text x="88" y="38" fill="white" style={{ fontSize: '13px', fontWeight: 700, fontFamily: fontDisplay }}>MINCHI OPERATE</text>
        <text x="88" y="54" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.16em', fontFamily: fontBody }}>INFORMATION LAYER</text>
      </g>

      {/* right nodes */}
      <text x={rightX + 80} y="22" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.16em', fontFamily: fontBody }}>INTERNAL TEAM</text>
      {colRightTop.map((n, i) => (
        <g key={i} transform={`translate(${rightX}, ${n.y})`}>
          <rect width="160" height="32" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" />
          <circle cx="16" cy="16" r="6" fill="#15162A" fillOpacity="0.12" />
          <text x="32" y="20" fill="#2E3454" style={{ fontSize: '12px', fontWeight: 500, fontFamily: fontBody }}>{n.label}</text>
        </g>
      ))}
      <text x={rightX + 80} y="132" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.16em', fontFamily: fontBody }}>PROFESSIONAL NETWORK</text>
      {colRightBot.map((n, i) => (
        <g key={i} transform={`translate(${rightX}, ${n.y})`}>
          <rect width="160" height="32" rx="16" fill="white" stroke={`url(#${G})`} strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="16" cy="16" r="6" fill={`url(#${G})`} opacity="0.25" />
          <text x="32" y="20" fill="#2E3454" style={{ fontSize: '12px', fontWeight: 500, fontFamily: fontBody }}>{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

/* ============================================================
   DEVICE MOCKUP — Business page
   A single clean laptop with a real, well-composed dashboard
   layout. Tablet and phone overlap subtly at the corner.
   ============================================================ */
export function DeviceMockup({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 580 400" className={className} fill="none" role="img" aria-label="Minchi Business application shown on laptop, tablet, and mobile">
      <Grad />

      {/* laptop */}
      <g transform="translate(20, 50)" className="animate-float-slow">
        {/* screen frame */}
        <rect width="400" height="260" rx="12" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.5" />
        {/* top bar */}
        <rect x="1" y="1" width="398" height="36" rx="11" fill="#F4F5F8" />
        <circle cx="20" cy="19" r="4" fill={`url(#${G})`} />
        <rect x="32" y="16" width="48" height="6" rx="3" fill="#15162A" fillOpacity="0.2" />
        <rect x="340" y="16" width="44" height="6" rx="3" fill="#15162A" fillOpacity="0.1" />
        {/* sidebar */}
        <rect x="1" y="37" width="72" height="222" fill="#15162A" />
        {['Sales', 'Stock', 'Bills', 'Staff', 'Assets'].map((label, i) => (
          <g key={label}>
            <rect x="12" y={52 + i * 30} width="48" height="7" rx="3.5" fill="white" fillOpacity={i === 0 ? '0.9' : '0.25'} />
            <text x="36" y={72 + i * 30} fill="white" fillOpacity={i === 0 ? '0.9' : '0.4'} style={{ fontSize: '7px', fontWeight: 500, fontFamily: fontBody }}>{label}</text>
          </g>
        ))}
        {/* main area — KPI row */}
        <rect x="80" y="48" width="148" height="56" rx="8" fill="#F4F5F8" />
        <rect x="92" y="60" width="50" height="5" rx="2.5" fill="#15162A" fillOpacity="0.15" />
        <text x="92" y="88" fill="#15162A" style={{ fontSize: '18px', fontWeight: 700, fontFamily: fontDisplay }}>€12.4k</text>
        <rect x="160" y="80" width="56" height="14" rx="7" fill={`url(#${G})`} opacity="0.15" />
        <text x="188" y="90" textAnchor="middle" fill="#FF5C1A" style={{ fontSize: '8px', fontWeight: 700, fontFamily: fontBody }}>+8%</text>

        <rect x="236" y="48" width="148" height="56" rx="8" fill="#F4F5F8" />
        <rect x="248" y="60" width="50" height="5" rx="2.5" fill="#15162A" fillOpacity="0.15" />
        <text x="248" y="88" fill="#15162A" style={{ fontSize: '18px', fontWeight: 700, fontFamily: fontDisplay }}>342</text>
        <text x="248" y="98" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, fontFamily: fontBody }}>orders today</text>

        {/* chart */}
        <rect x="80" y="112" width="148" height="92" rx="8" fill="#F4F5F8" />
        <rect x="92" y="124" width="40" height="4" rx="2" fill="#15162A" fillOpacity="0.12" />
        <path d="M92 188 L112 168 L132 176 L152 152 L172 160 L192 140 L212 148" stroke={`url(#${G})`} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M92 188 L112 168 L132 176 L152 152 L172 160 L192 140 L212 148 L212 196 L92 196 Z" fill={`url(#${G})`} opacity="0.08" />

        {/* bar chart */}
        <rect x="236" y="112" width="148" height="92" rx="8" fill="#F4F5F8" />
        <rect x="248" y="124" width="40" height="4" rx="2" fill="#15162A" fillOpacity="0.12" />
        {[38, 58, 48, 72, 62, 84].map((h, i) => (
          <rect key={i} x={256 + i * 20} y={196 - h} width="12" height={h} rx="3" fill={i === 5 ? `url(#${G})` : '#15162A'} fillOpacity={i === 5 ? '1' : '0.12'} />
        ))}

        {/* list */}
        <rect x="80" y="212" width="304" height="44" rx="8" fill="#F4F5F8" />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x="92" y={222 + i * 18} width="80" height="4" rx="2" fill="#15162A" fillOpacity="0.12" />
            <rect x="180" y={221 + i * 18} width="40" height="6" rx="3" fill={`url(#${G})`} opacity="0.2" />
            <rect x="300" y={222 + i * 18} width="70" height="4" rx="2" fill="#15162A" fillOpacity="0.08" />
          </g>
        ))}
      </g>

      {/* laptop base */}
      <rect x="10" y="308" width="420" height="6" rx="3" fill="#15162A" fillOpacity="0.1" />

      {/* tablet — overlapping bottom right */}
      <g transform="translate(395, 180)" className="animate-float-medium">
        <rect width="100" height="140" rx="10" fill="#15162A" />
        <rect x="6" y="6" width="88" height="128" rx="5" fill="white" />
        <rect x="14" y="14" width="70" height="5" rx="2.5" fill={`url(#${G})`} />
        <rect x="14" y="26" width="44" height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
        <rect x="14" y="38" width="76" height="34" rx="5" fill="#F4F5F8" />
        <path d="M20 66 L30 54 L40 60 L50 46 L60 52 L70 42 L78 48" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x="14" y={80 + i * 16} width="76" height="12" rx="4" fill="#F4F5F8" />
        ))}
        <rect x="20" y={84} width="40" height="3" rx="1.5" fill="#15162A" fillOpacity="0.1" />
        <rect x="20" y={100} width="50" height="3" rx="1.5" fill="#15162A" fillOpacity="0.08" />
      </g>

      {/* phone — overlapping bottom right corner */}
      <g transform="translate(470, 250)" className="animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <rect width="64" height="116" rx="10" fill="#15162A" />
        <rect x="5" y="5" width="54" height="106" rx="5" fill="white" />
        <rect x="11" y="13" width="42" height="4" rx="2" fill={`url(#${G})`} />
        <rect x="11" y="23" width="26" height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
        <rect x="11" y="33" width="42" height="28" rx="5" fill="#F4F5F8" />
        <path d="M16 57 L24 47 L32 52 L40 42 L48 48" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <rect x="11" y="67" width="42" height="14" rx="4" fill="#F4F5F8" />
        <rect x="16" y="71" width="24" height="3" rx="1.5" fill="#15162A" fillOpacity="0.1" />
        <rect x="11" y="85" width="42" height="20" rx="5" fill={`url(#${G})`} opacity="0.12" />
        <rect x="16" y="91" width="30" height="3" rx="1.5" fill={`url(#${G})`} />
      </g>
    </svg>
  );
}

/* ============================================================
   ABOUT — people, information, technology
   Four person nodes at corners, central tech hub,
   two floating info cards. Clean, symmetric, calm.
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
      <Grad />

      {/* connectors */}
      {people.map((p, i) => (
        <line key={i} x1={p.x} y1={p.y} x2={cx} y2={cy} stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="4 5" className="animate-flow-dash" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}

      {/* person nodes */}
      {people.map((p, i) => (
        <g key={i} transform={`translate(${p.x}, ${p.y})`}>
          <circle r="28" fill="white" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
          <circle r="9" cy="-5" fill="#15162A" fillOpacity="0.12" />
          <path d="M-12 14 a12 12 0 0 1 24 0" fill="#15162A" fillOpacity="0.12" />
        </g>
      ))}

      {/* centre hub */}
      <g transform={`translate(${cx}, ${cy})`}>
        <circle r="44" fill="white" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
        <circle r="44" fill="none" stroke={`url(#${G})`} strokeWidth="2" opacity="0.5" />
        <image href="/Minchi_Logo.png" x="-22" y="-22" width="44" height="44" preserveAspectRatio="xMidYMid meet" />
      </g>

      {/* two floating info cards */}
      <g transform="translate(180, 20)" className="animate-float-slow">
        <rect width="64" height="42" rx="6" fill="white" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
        <rect x="10" y="10" width="28" height="3" rx="1.5" fill={`url(#${G})`} />
        <rect x="10" y="20" width="44" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.08" />
        <rect x="10" y="28" width="34" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.06" />
      </g>
      <g transform="translate(268, 300)" className="animate-float-medium" style={{ animationDelay: '1.2s' }}>
        <rect width="64" height="42" rx="6" fill="white" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
        <rect x="10" y="10" width="18" height="3" rx="1.5" fill={`url(#${G})`} />
        <rect x="10" y="20" width="44" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.08" />
        <rect x="10" y="28" width="28" height="2.5" rx="1.25" fill="#15162A" fillOpacity="0.06" />
      </g>
    </svg>
  );
}

/* ============================================================
   CONTACT — minimal envelope + accent dot
   ============================================================ */
export function ContactIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 280" className={className} fill="none" role="img" aria-label="Get in touch with Minchi">
      <Grad />
      <g className="animate-float-slow">
        <rect x="110" y="80" width="180" height="120" rx="12" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.5" />
        <path d="M124 96 l76 56 l76 -56" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.5" fill="none" />
        <path d="M124 96 l76 56 l76 -56" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" />
      </g>
      <circle cx="310" cy="90" r="10" fill="white" stroke={`url(#${G})`} strokeWidth="2" />
      <circle cx="310" cy="90" r="3.5" fill={`url(#${G})`} />
      <g transform="translate(80, 200)" className="animate-float-medium">
        <circle r="14" fill="#15162A" />
        <path d="M-5 -1 l3 3 l7 -7" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
