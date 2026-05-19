// SVG football pitch — portrait orientation, standard proportions
export default function PitchSVG({ width = 440, height = 620 }) {
  const W = width
  const H = height

  // Key measurements (proportional to pitch size)
  const pad = 3               // border stroke inset
  const halfY = H / 2

  const paW = W * 0.65        // penalty area width
  const paH = H * 0.135       // penalty area height
  const paX = (W - paW) / 2

  const gbW = W * 0.32        // 6-yard box width
  const gbH = H * 0.048
  const gbX = (W - gbW) / 2

  const goalW = W * 0.25
  const goalH = H * 0.022
  const goalX = (W - goalW) / 2

  const pSpotY = H * 0.135    // penalty spot distance from goal line
  const cr = H * 0.1          // center circle radius

  // Grass stripe count
  const stripes = 8
  const stripeH = H / stripes

  const lineProps = { fill: 'none', stroke: 'rgba(255,255,255,0.92)', strokeWidth: 2 }

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ display: 'block', borderRadius: 4 }}
    >
      {/* Grass base */}
      <rect x={0} y={0} width={W} height={H} fill="#2a7a36" />

      {/* Alternating grass stripes */}
      {Array.from({ length: stripes }).map((_, i) => (
        i % 2 === 0
          ? <rect key={i} x={0} y={i * stripeH} width={W} height={stripeH} fill="rgba(0,0,0,0.07)" />
          : null
      ))}

      {/* Outer boundary */}
      <rect x={pad} y={pad} width={W - pad * 2} height={H - pad * 2} {...lineProps} strokeWidth={3} />

      {/* Half-way line */}
      <line x1={pad} y1={halfY} x2={W - pad} y2={halfY} {...lineProps} />

      {/* Center circle */}
      <circle cx={W / 2} cy={halfY} r={cr} {...lineProps} />
      <circle cx={W / 2} cy={halfY} r={4} fill="rgba(255,255,255,0.9)" />

      {/* Top penalty area */}
      <rect x={paX} y={pad} width={paW} height={paH} {...lineProps} />
      {/* Top 6-yard box */}
      <rect x={gbX} y={pad} width={gbW} height={gbH} {...lineProps} />
      {/* Top penalty spot */}
      <circle cx={W / 2} cy={pSpotY} r={3.5} fill="rgba(255,255,255,0.9)" />
      {/* Top goal */}
      <rect x={goalX} y={-goalH + pad} width={goalW} height={goalH} fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.8)" strokeWidth={2} />

      {/* Bottom penalty area */}
      <rect x={paX} y={H - pad - paH} width={paW} height={paH} {...lineProps} />
      {/* Bottom 6-yard box */}
      <rect x={gbX} y={H - pad - gbH} width={gbW} height={gbH} {...lineProps} />
      {/* Bottom penalty spot */}
      <circle cx={W / 2} cy={H - pSpotY} r={3.5} fill="rgba(255,255,255,0.9)" />
      {/* Bottom goal */}
      <rect x={goalX} y={H - pad} width={goalW} height={goalH} fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.8)" strokeWidth={2} />

      {/* Corner arcs */}
      <path d={`M ${pad} ${pad + 14} A 14 14 0 0 1 ${pad + 14} ${pad}`} {...lineProps} />
      <path d={`M ${W - pad - 14} ${pad} A 14 14 0 0 1 ${W - pad} ${pad + 14}`} {...lineProps} />
      <path d={`M ${pad} ${H - pad - 14} A 14 14 0 0 0 ${pad + 14} ${H - pad}`} {...lineProps} />
      <path d={`M ${W - pad} ${H - pad - 14} A 14 14 0 0 0 ${W - pad - 14} ${H - pad}`} {...lineProps} />
    </svg>
  )
}
