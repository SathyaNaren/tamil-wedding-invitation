/** The muhurtham essentials laid out before the sacred fire. Original artwork. */
/** A silver thaambalam: wide dish, raised beaded rim. */
const Plate = ({ x, w }: { x: number; w: number }) => (
  <g>
    <ellipse cx={x} cy="133" rx={w / 2 - 4} ry="11" fill="#000" opacity="0.35" />
    <ellipse cx={x} cy="127" rx={w / 2 + 2} ry="17" fill="url(#g-silver)" />
    <ellipse cx={x} cy="124" rx={w / 2 - 6} ry="11" fill="#aab2bb" />
    <ellipse cx={x} cy="125" rx={w / 2 - 10} ry="8.5" fill="#dfe4e9" />
    <ellipse cx={x} cy="127" rx={w / 2 - 1} ry="15" fill="none" stroke="#fff" strokeWidth="2.2" strokeDasharray="0.1 7" strokeLinecap="round" />
  </g>
)

/** A folded silk garment with a zari border. */
function Folded({ x, silk, border, shade }: { x: number; silk: string; border: string; shade: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {[108, 90, 72].map((y, i) => (
        <g key={y} transform={`translate(${i * 2 - 2} 0)`}>
          <rect x={-42 + i * 3} y={y} width={84 - i * 6} height="18" rx="5" fill={i === 1 ? shade : silk} />
          <rect x={-42 + i * 3} y={y + 11} width={84 - i * 6} height="5" fill={border} />
          <path d={`M${-36 + i * 3} ${y + 9} H${36 - i * 3}`} stroke="#f3dc9f" strokeWidth="1.6" strokeDasharray="1.5 6" />
        </g>
      ))}
      <path d="M14 72 H28 V124 H14 Z" fill={border} opacity="0.9" />
      <path d="M17 76 V122 M25 76 V122" stroke="#8a6524" strokeWidth="1" strokeDasharray="3 3" />
    </g>
  )
}

export function Offerings({ className }: { className?: string }) {
  return (
    <svg viewBox="-6 0 652 148" className={className} aria-hidden="true">
      {/* muhurtham pattu saree */}
      <Plate x={62} w={112} />
      <Folded x={62} silk="#b3122e" shade="#8e0f27" border="#e0b04a" />

      {/* fruits: bananas, apples, oranges, grapes */}
      <Plate x={174} w={112} />
      <g>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${130 + i * 5} ${96 + i * 7} Q${152 + i * 4} ${128 + i * 2} ${196 + i * 4} ${104 + i * 5}`} stroke={i === 1 ? '#f2c431' : '#e6b11f'} strokeWidth="10" strokeLinecap="round" fill="none" />
        ))}
        {[
          { x: 188, y: 100, c: '#c42135' },
          { x: 208, y: 112, c: '#f08a1d' },
          { x: 164, y: 96, c: '#f08a1d' },
        ].map((f) => (
          <g key={`${f.x}-${f.y}`}>
            <circle cx={f.x} cy={f.y} r="15" fill={f.c} />
            <circle cx={f.x - 5} cy={f.y - 5} r="4" fill="#fff" opacity="0.3" />
            <path d={`M${f.x} ${f.y - 14} q2 -7 8 -8`} stroke="#4f7a32" strokeWidth="3" fill="none" />
          </g>
        ))}
        {[[136, 116], [146, 120], [141, 108], [151, 111], [156, 122]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6.5" fill="#6d2a63" />
        ))}
      </g>

      {/* centre front: turmeric, thali on a thread, kumkum */}
      <Plate x={320} w={160} />
      {[
        { x: 268, c: '#eab308' },
        { x: 372, c: '#c0182c' },
      ].map((b) => (
        <g key={b.x}>
          <path d={`M${b.x - 18} 112 Q${b.x} 98 ${b.x + 18} 112 Z`} fill={b.c} />
          <path d={`M${b.x - 20} 112 H${b.x + 20} Q${b.x + 16} 128 ${b.x} 128 Q${b.x - 16} 128 ${b.x - 20} 112 Z`} fill="url(#g-brass)" />
        </g>
      ))}
      <path d="M298 108 C300 132 340 132 342 108" stroke="#eab308" strokeWidth="4" fill="none" />
      <circle cx="320" cy="127" r="7" fill="url(#g-gold)" />
      <circle cx="309" cy="125" r="3.5" fill="url(#g-gold)" />
      <circle cx="331" cy="125" r="3.5" fill="url(#g-gold)" />

      {/* coconut with betel leaves and nuts */}
      <Plate x={466} w={112} />
      {[-55, -20, 20, 55].map((a) => (
        <path key={a} transform={`translate(466 122) rotate(${a})`} d="M0 0 C-22 -10 -20 -38 0 -48 C20 -38 22 -10 0 0 Z" fill="url(#g-leaf)" stroke="#a8c98a" strokeOpacity="0.5" />
      ))}
      <ellipse cx="466" cy="100" rx="21" ry="24" fill="url(#g-coconut)" />
      <path d="M466 76 q-3 -9 4 -14" stroke="#7a4a22" strokeWidth="3" fill="none" />
      <circle cx="466" cy="102" r="4" fill="#c0182c" />
      {[440, 488, 501].map((x) => (
        <circle key={x} cx={x} cy="122" r="6" fill="#a0602f" />
      ))}

      {/* groom's veshti and angavastram */}
      <Plate x={578} w={112} />
      <Folded x={578} silk="#f7eed8" shade="#e9dcbc" border="#d2a23c" />

      {/* loose flowers in front */}
      {[20, 112, 228, 246, 394, 412, 524, 620].map((x, i) => (
        <circle key={x} cx={x} cy={138 + (i % 2) * 3} r="4.5" fill={i % 3 === 0 ? '#f7f1df' : i % 3 === 1 ? '#f39c12' : '#c42135'} />
      ))}
    </svg>
  )
}
