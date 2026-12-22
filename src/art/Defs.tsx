/** Shared SVG gradients / filters, rendered once and referenced across the page. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e3a6" />
          <stop offset="0.45" stopColor="#d5ad62" />
          <stop offset="1" stopColor="#9c7432" />
        </linearGradient>
        <linearGradient id="g-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a8823d" />
          <stop offset="0.35" stopColor="#f3dc9f" />
          <stop offset="0.6" stopColor="#d5ad62" />
          <stop offset="1" stopColor="#8f6a2c" />
        </linearGradient>
        <linearGradient id="g-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5e4318" />
          <stop offset="0.22" stopColor="#b88a3c" />
          <stop offset="0.42" stopColor="#fbe9b4" />
          <stop offset="0.58" stopColor="#d9aa55" />
          <stop offset="0.85" stopColor="#8a6424" />
          <stop offset="1" stopColor="#4d3612" />
        </linearGradient>
        <linearGradient id="g-copper" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a2a14" />
          <stop offset="0.35" stopColor="#c8743f" />
          <stop offset="0.5" stopColor="#f2b78a" />
          <stop offset="0.7" stopColor="#a85a2c" />
          <stop offset="1" stopColor="#4a210f" />
        </linearGradient>
        <linearGradient id="g-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1f100c" />
          <stop offset="0.25" stopColor="#4a2a1d" />
          <stop offset="0.5" stopColor="#6e412c" />
          <stop offset="0.75" stopColor="#4a2a1d" />
          <stop offset="1" stopColor="#1f100c" />
        </linearGradient>
        <linearGradient id="g-wood-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a3424" />
          <stop offset="1" stopColor="#2a1610" />
        </linearGradient>
        <linearGradient id="g-silver" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7d858f" />
          <stop offset="0.28" stopColor="#f4f6f8" />
          <stop offset="0.5" stopColor="#aeb5be" />
          <stop offset="0.74" stopColor="#ffffff" />
          <stop offset="1" stopColor="#848c96" />
        </linearGradient>
        <radialGradient id="g-flame" cx="0.5" cy="0.75" r="0.6">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset="0.35" stopColor="#ffe08a" />
          <stop offset="0.7" stopColor="#ff9f2e" />
          <stop offset="1" stopColor="#e0561b" stopOpacity="0.85" />
        </radialGradient>
        <radialGradient id="g-glow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#ffb24d" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6f9a4a" />
          <stop offset="0.6" stopColor="#3f6b35" />
          <stop offset="1" stopColor="#263d2d" />
        </linearGradient>
        <linearGradient id="g-banana" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f5a2c" />
          <stop offset="0.5" stopColor="#5f9145" />
          <stop offset="1" stopColor="#2c4f2a" />
        </linearGradient>
        <radialGradient id="g-marigold" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#ffd75e" />
          <stop offset="0.55" stopColor="#f6a21d" />
          <stop offset="1" stopColor="#c8650c" />
        </radialGradient>
        <radialGradient id="g-marigold-y" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#fff2a0" />
          <stop offset="0.55" stopColor="#f7cf2c" />
          <stop offset="1" stopColor="#c99412" />
        </radialGradient>
        <radialGradient id="g-jasmine" cx="0.4" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f5f0e1" />
          <stop offset="1" stopColor="#d6ccb0" />
        </radialGradient>
        <radialGradient id="g-rose" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#d2384f" />
          <stop offset="1" stopColor="#6e1020" />
        </radialGradient>
        <radialGradient id="g-wax" cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#fbecbd" />
          <stop offset="0.45" stopColor="#dcb466" />
          <stop offset="0.85" stopColor="#a67b35" />
          <stop offset="1" stopColor="#7d5823" />
        </radialGradient>
        <radialGradient id="g-coconut" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#a8703f" />
          <stop offset="1" stopColor="#4b2b16" />
        </radialGradient>
      </defs>
    </svg>
  )
}
