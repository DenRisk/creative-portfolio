/*
 * Abstract artwork for the hero layers: no project, no text, only the portfolio palette.
 * Every drawing uses the plane's own proportions (1123 × 640), so it fills its layer exactly.
 */

const VIEWBOX = '0 0 1123 640'

/** Interface: a calm app layout with sidebar, search, a gradient banner and three cards. */
export function InterfaceArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={VIEWBOX} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="art-banner" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9e78" />
          <stop offset="0.5" stopColor="#e8407a" />
          <stop offset="1" stopColor="#7e3c97" />
        </linearGradient>
        <linearGradient id="art-bars" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7e3c97" />
          <stop offset="1" stopColor="#e8407a" />
        </linearGradient>
      </defs>

      {/* Sidebar */}
      <rect width="196" height="640" fill="#faf4f8" />
      <circle cx="52" cy="54" r="16" fill="url(#art-banner)" />
      <rect x="80" y="46" width="78" height="16" rx="8" fill="#eadbe7" />
      {[0, 1, 2, 3, 4].map(i => (
        <rect key={i} x="32" y={118 + i * 52} width={i === 1 ? 132 : 118} height="24" rx="12" fill={i === 1 ? '#f8d5e4' : '#f0e6ef'} />
      ))}
      <rect x="32" y="170" width="5" height="24" rx="2.5" fill="#d6186f" />

      {/* Top bar */}
      <rect x="236" y="34" width="380" height="42" rx="21" fill="#f5eef4" />
      <circle cx="262" cy="55" r="8" fill="none" stroke="#c9b5c7" strokeWidth="3" />
      <circle cx="1004" cy="55" r="16" fill="#f5eef4" />
      <circle cx="1062" cy="55" r="21" fill="url(#art-banner)" />

      {/* Banner */}
      <rect x="236" y="104" width="852" height="212" rx="24" fill="url(#art-banner)" />
      <circle cx="972" cy="226" r="98" fill="#fff" fillOpacity="0.12" />
      <circle cx="1046" cy="140" r="54" fill="#fff" fillOpacity="0.12" />
      <rect x="276" y="148" width="330" height="24" rx="12" fill="#fff" fillOpacity="0.95" />
      <rect x="276" y="188" width="250" height="14" rx="7" fill="#fff" fillOpacity="0.7" />
      <rect x="276" y="236" width="146" height="42" rx="21" fill="#fff" />

      {/* Cards */}
      {[236, 528, 820].map(x => (
        <rect key={x} x={x} y="342" width="268" height="262" rx="22" fill="#fff" stroke="#efe3ee" strokeWidth="2" />
      ))}

      {/* Card 1: icon and text */}
      <circle cx="284" cy="394" r="24" fill="#fbe0ea" />
      <circle cx="284" cy="394" r="9" fill="#d6186f" />
      <rect x="264" y="444" width="180" height="16" rx="8" fill="#ecdfe9" />
      <rect x="264" y="474" width="140" height="12" rx="6" fill="#f3ebf2" />
      <rect x="264" y="498" width="160" height="12" rx="6" fill="#f3ebf2" />
      <rect x="264" y="546" width="96" height="30" rx="15" fill="#fbe0ea" />

      {/* Card 2: bar chart */}
      <rect x="556" y="372" width="120" height="14" rx="7" fill="#ecdfe9" />
      {[92, 140, 110, 172, 128, 156].map((h, i) => (
        <rect key={i} x={566 + i * 36} y={576 - h} width="20" height={h} rx="10" fill="url(#art-bars)" fillOpacity={0.55 + i * 0.07} />
      ))}

      {/* Card 3: donut chart */}
      <circle cx="954" cy="460" r="62" fill="none" stroke="#f3ebf2" strokeWidth="18" />
      <circle
        cx="954"
        cy="460"
        r="62"
        fill="none"
        stroke="url(#art-banner)"
        strokeWidth="18"
        strokeLinecap="round"
        strokeDasharray="270 390"
        transform="rotate(-90 954 460)"
      />
      <rect x="904" y="556" width="100" height="12" rx="6" fill="#ecdfe9" />
    </svg>
  )
}

/** Logic: a quiet network of connected nodes on the glass sheet. */
export function LogicArt({ className }: { className?: string }) {
  const nodes = [
    [170, 170],
    [420, 120],
    [400, 360],
    [660, 230],
    [700, 480],
    [930, 150],
    [960, 400],
  ] as const
  const links = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [2, 4],
    [3, 5],
    [3, 6],
    [4, 6],
  ] as const
  return (
    <svg className={className} viewBox={VIEWBOX} preserveAspectRatio="none" aria-hidden="true">
      {links.map(([a, b]) => {
        const [x1, y1] = nodes[a]
        const [x2, y2] = nodes[b]
        const mx = (x1 + x2) / 2
        return (
          <path
            key={`${a}-${b}`}
            d={`M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`}
            fill="none"
            stroke="#b9579a"
            strokeOpacity="0.45"
            strokeWidth="4"
          />
        )
      })}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 3 ? 34 : 24} fill="#fff" fillOpacity="0.9" />
          <circle cx={x} cy={y} r={i === 3 ? 16 : 10} fill={i % 2 ? '#7e3c97' : '#d6186f'} fillOpacity="0.75" />
        </g>
      ))}
    </svg>
  )
}

/** Components: UI building blocks drawn as light outlines on the dark inner panel. */
export function ComponentsArt({ className }: { className?: string }) {
  const line = { fill: 'none', stroke: '#fff', strokeOpacity: 0.42, strokeWidth: 4 } as const
  const soft = { fill: '#fff', fillOpacity: 0.14 } as const
  return (
    <svg className={className} viewBox="0 0 1023 540" preserveAspectRatio="none" aria-hidden="true">
      {/* Button */}
      <rect x="70" y="70" width="230" height="70" rx="35" {...line} />
      <rect x="112" y="98" width="146" height="14" rx="7" {...soft} />

      {/* Toggle */}
      <rect x="360" y="76" width="120" height="58" rx="29" {...line} />
      <circle cx="451" cy="105" r="19" fill="#ff8ab8" fillOpacity="0.85" />

      {/* Input with cursor */}
      <rect x="540" y="70" width="400" height="70" rx="16" {...line} />
      <rect x="572" y="98" width="190" height="14" rx="7" {...soft} />
      <rect x="772" y="90" width="4" height="30" rx="2" fill="#ff8ab8" fillOpacity="0.85" />

      {/* Checkboxes */}
      {[0, 1, 2].map(i => (
        <g key={i}>
          <rect x="70" y={210 + i * 74} width="44" height="44" rx="11" {...line} />
          {i === 0 && <path d="M80 233l10 10 17-21" fill="none" stroke="#ff8ab8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="140" y={225 + i * 74} width={[170, 130, 150][i]} height="14" rx="7" {...soft} />
        </g>
      ))}

      {/* Card */}
      <rect x="400" y="200" width="300" height="270" rx="22" {...line} />
      <rect x="428" y="228" width="244" height="110" rx="14" {...soft} />
      <rect x="428" y="364" width="180" height="16" rx="8" {...soft} />
      <rect x="428" y="396" width="130" height="12" rx="6" {...soft} />

      {/* Slider and avatar group */}
      <rect x="760" y="236" width="190" height="6" rx="3" fill="#fff" fillOpacity="0.3" />
      <rect x="760" y="236" width="118" height="6" rx="3" fill="#ff8ab8" fillOpacity="0.85" />
      <circle cx="878" cy="239" r="15" fill="#fff" fillOpacity="0.9" />
      {[0, 1, 2].map(i => (
        <circle key={i} cx={790 + i * 46} cy="356" r="28" {...line} />
      ))}
      <rect x="760" y="426" width="190" height="44" rx="22" {...line} />
    </svg>
  )
}
