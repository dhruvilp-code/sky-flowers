export const WhatsAppIcon = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...p}>
    <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.8l4.8-1.3A9.8 9.8 0 1 0 12 2.2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path
      fill="currentColor"
      d="M8.6 7.4c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.4.7 1 1.4 1.6 1.9.6.5 1.3.9 1.9 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .3 0 1-.4 1.5-.4.5-1.3 1-2 1-.8 0-1.6-.2-3.3-1-2-1-3.4-2.9-3.8-3.5-.4-.5-1.2-1.8-1.2-3 0-1.2.6-1.8.9-2.1z"
    />
  </svg>
)

export const MessageIcon = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...p}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 3 13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M8 8.5h8M8 11.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const Check = (p) => (
  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" {...p}>
    <path d="M5 10.5l3.2 3L15 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Arrow = ({ left, ...p }) => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" style={left ? { transform: 'scaleX(-1)' } : undefined} {...p}>
    <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Close = (p) => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" {...p}>
    <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

// Little flower glyphs for the flower-type step.
export function FlowerGlyph({ kind }) {
  const tulip = (x, c, rot = 0) => (
    <g transform={`translate(${x} 22) rotate(${rot})`}>
      <path d="M0 -12 C7 -9 8 4 0 9 C-8 4 -7 -9 0 -12Z" fill={c} />
      <path d="M-8 -9 C-2 -6 1 2 0 9 C-8 7 -11 -1 -8 -9Z" fill={c} opacity=".75" />
    </g>
  )
  const rose = (x, y, c) => (
    <g transform={`translate(${x} ${y})`}>
      <circle r="10" fill={c} />
      <path d="M0 0a2 2 0 1 1 4 0a4.5 4.5 0 1 1 -9 0a7 7 0 1 1 14 0" fill="none" stroke="#9b3c45" strokeWidth="1.4" opacity=".55" strokeLinecap="round" />
    </g>
  )
  return (
    <svg viewBox="0 0 64 48" className="h-12 w-16" aria-hidden="true">
      <path d="M32 47 L32 30 M22 47 L26 30 M42 47 L38 30" stroke="#6f9a7a" strokeWidth="2.5" strokeLinecap="round" />
      {kind === 'tulips' && (
        <>
          {tulip(20, '#f4b6c4', -12)}
          {tulip(44, '#f08e72', 12)}
          {tulip(32, '#e86f7e')}
        </>
      )}
      {kind === 'roses' && (
        <>
          {rose(21, 24, '#f4a7b6')}
          {rose(43, 24, '#e86f7e')}
          {rose(32, 17, '#f19a86')}
        </>
      )}
      {kind === 'mixed' && (
        <>
          {rose(20, 25, '#f4b6c4')}
          {tulip(44, '#f08e72', 12)}
          <g transform="translate(32 16)">
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cy="-5" rx="3.6" ry="5.4" fill="#fff1d6" transform={`rotate(${a})`} />
            ))}
            <circle r="2.6" fill="#e0a84f" />
          </g>
        </>
      )}
    </svg>
  )
}
