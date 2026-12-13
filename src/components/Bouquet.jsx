import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { memo } from 'react'
import { moods, sizes } from '../data/site'
import { mix, shades } from '../lib/color'

const GOLDEN = (137.508 * Math.PI) / 180
const SPACING = 27
const SQUASH = 0.78 // flattens the dome into a front-facing bouquet
const CX = 200
const LEAF_GREENS = ['#6f9a7a', '#557f62', '#8bb092']
const FALLBACK = ['#f4b6c4', '#fff1d6']

// Positions for n flowers on a sunflower spiral: adding flowers grows the edge, the core stays put.
function layout(n) {
  const spread = SPACING * Math.sqrt(n)
  const cy = 250 - spread * SQUASH * 0.85
  const spots = Array.from({ length: n }, (_, i) => {
    const d = SPACING * Math.sqrt(i + 0.5)
    return {
      i,
      x: CX + Math.cos(i * GOLDEN) * d,
      y: cy + Math.sin(i * GOLDEN) * d * SQUASH,
      r: 31 - (i % 3) * 3,
    }
  })
  const leafCount = Math.round(4 + n * 0.5)
  const leaves = Array.from({ length: leafCount }, (_, j) => {
    const a = ((160 + (j * 220) / (leafCount - 1)) * Math.PI) / 180
    return {
      x: CX + Math.cos(a) * spread * 0.85,
      y: cy + Math.sin(a) * spread * 0.85 * SQUASH,
      rot: (a * 180) / Math.PI + 90,
      len: j % 2 ? 54 : 70,
      fill: LEAF_GREENS[j % 3],
    }
  })
  const dots = Array.from({ length: Math.round(n * 0.7) }, (_, i) => {
    const d = SPACING * Math.sqrt(i + 1.2) + 6
    const a = i * GOLDEN + 1.2
    return { x: CX + Math.cos(a) * d, y: cy + Math.sin(a) * d * SQUASH }
  })
  return { spots, leaves, dots, spread, cy }
}

const kindFor = (flowerId, i) => {
  if (flowerId === 'roses') return 'rose'
  if (flowerId === 'tulips') return 'tulip'
  return ['rose', 'tulip', 'rose', 'bloom'][i % 4]
}

const fillStyle = (fill) => ({ fill, transition: 'fill .6s ease' })

function Rose({ r, c }) {
  const petals = [0, 1, 2, 3, 4].map((k) => {
    const a = (k / 5) * Math.PI * 2 - Math.PI / 2
    return <circle key={k} cx={Math.cos(a) * r * 0.42} cy={Math.sin(a) * r * 0.42} r={r * 0.6} style={fillStyle(c.base)} />
  })
  return (
    <>
      {petals}
      <circle r={r * 0.62} cx={r * 0.04} cy={-r * 0.03} style={fillStyle(c.mid)} />
      <path
        d={`M0 0 a${r * 0.12} ${r * 0.12} 0 1 1 ${r * 0.24} 0 a${r * 0.26} ${r * 0.26} 0 1 1 ${-r * 0.52} 0 a${r * 0.4} ${r * 0.4} 0 1 1 ${r * 0.8} 0`}
        fill="none"
        strokeWidth={r * 0.08}
        strokeLinecap="round"
        style={{ stroke: c.dark, transition: 'stroke .6s ease' }}
        opacity=".55"
      />
    </>
  )
}

function Tulip({ r, c, tilt }) {
  return (
    <g transform={`rotate(${tilt})`}>
      <path
        d={`M0 ${-r} C${r * 0.6} ${-r * 0.7} ${r * 0.62} ${r * 0.35} 0 ${r * 0.78} C${-r * 0.62} ${r * 0.35} ${-r * 0.6} ${-r * 0.7} 0 ${-r}Z`}
        style={fillStyle(c.mid)}
      />
      <path
        d={`M${-r * 0.72} ${-r * 0.78} C${-r * 0.15} ${-r * 0.55} ${r * 0.18} ${r * 0.2} 0 ${r * 0.78} C${-r * 0.72} ${r * 0.58} ${-r * 0.98} ${-r * 0.1} ${-r * 0.72} ${-r * 0.78}Z`}
        style={fillStyle(c.base)}
      />
      <path
        d={`M${r * 0.72} ${-r * 0.78} C${r * 0.15} ${-r * 0.55} ${-r * 0.18} ${r * 0.2} 0 ${r * 0.78} C${r * 0.72} ${r * 0.58} ${r * 0.98} ${-r * 0.1} ${r * 0.72} ${-r * 0.78}Z`}
        style={fillStyle(c.base)}
        opacity=".92"
      />
    </g>
  )
}

function Bloom({ r, c }) {
  return (
    <>
      {[0, 1, 2, 3, 4].map((k) => (
        <ellipse
          key={k}
          cy={-r * 0.48}
          rx={r * 0.36}
          ry={r * 0.52}
          transform={`rotate(${k * 72})`}
          style={fillStyle(c.base)}
        />
      ))}
      <circle r={r * 0.24} style={fillStyle(c.dark)} />
    </>
  )
}

const FLOWER = { rose: Rose, tulip: Tulip, bloom: Bloom }

function Bouquet({ sizeId = 'medium', moodId = 'pastel', customColors = [], flowerId = 'mixed', bloom: bloomProp = false, sway = false, className = '', title }) {
  // Reduced motion: show the finished bouquet straight away, no bloom.
  const reduced = useReducedMotion()
  const bloom = bloomProp && !reduced
  const size = sizes.find((s) => s.id === sizeId) ?? sizes[2]
  const mood = moods.find((x) => x.id === moodId) ?? moods[0]
  const palette = (mood.colors ?? (customColors.length ? customColors : FALLBACK)).map(shades)
  const { spots, leaves, dots, spread, cy } = layout(size.stems)

  const W = spread + 58
  const top = cy - spread * SQUASH - 34
  const Wf = W * 0.86
  const paper = mood.paper
  const paperShade = mix(paper, '#5b3b2a', 0.09)
  const paperDeep = mix(paper, '#5b3b2a', 0.16)
  const delay = (i) => (bloom ? 0.35 + i * 0.07 : 0.04 * (i % 5))
  const ease = { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  const move = { transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }

  return (
    <svg viewBox="0 0 400 450" className={className} role="img" aria-label={title ?? `${size.label} bouquet, ${mood.label.toLowerCase()}`}>
      <g style={{ transform: `translate(200px,445px) scale(${size.scale}) translate(-200px,-445px)`, ...move }}>
        <m.g
          style={{ transformBox: 'view-box', transformOrigin: '200px 440px' }}
          animate={sway ? { rotate: [-0.9, 0.9] } : undefined}
          transition={sway ? { duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' } : undefined}
        >
          {/* back paper */}
          <path d={`M200 335 L${CX - W} ${cy + 18} Q${CX - W * 0.82} ${top - 6} ${CX - W * 0.22} ${top}Z`} style={{ ...fillStyle(paperShade), ...move }} />
          <path d={`M200 335 L${CX + W} ${cy + 18} Q${CX + W * 0.82} ${top - 6} ${CX + W * 0.22} ${top}Z`} style={{ ...fillStyle(paperDeep), ...move }} />

          {/* stems */}
          <g stroke="#5f8a6a" strokeWidth="5" strokeLinecap="round" fill="none">
            {spots.map((s) => (
              <m.path
                key={s.i}
                d={`M${s.x} ${s.y} Q${(s.x + 200) / 2} ${(s.y + 330) / 2 + 10} 200 335`}
                initial={bloom ? { pathLength: 0 } : false}
                animate={{ pathLength: 1 }}
                transition={{ ...ease, delay: bloom ? 0.1 + s.i * 0.03 : 0 }}
              />
            ))}
          </g>

          {/* leaves */}
          <AnimatePresence initial={bloom}>
            {leaves.map((l, j) => (
              <g key={j} style={{ transform: `translate(${l.x}px,${l.y}px) rotate(${l.rot}deg)`, ...move }}>
                <m.g
                  style={{ transformBox: 'fill-box', originX: 0.5, originY: 1 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ ...ease, delay: bloom ? 0.25 + j * 0.05 : 0 }}
                >
                  <path
                    d={`M0 0 C${l.len * 0.3} ${-l.len * 0.25} ${l.len * 0.3} ${-l.len * 0.75} 0 ${-l.len} C${-l.len * 0.3} ${-l.len * 0.75} ${-l.len * 0.3} ${-l.len * 0.25} 0 0Z`}
                    fill={l.fill}
                  />
                  <path d={`M0 -4 L0 ${-l.len * 0.85}`} stroke="#ffffff" strokeOpacity=".25" strokeWidth="1.5" />
                </m.g>
              </g>
            ))}
          </AnimatePresence>

          {/* flowers, drawn back to front */}
          <AnimatePresence initial={bloom}>
            {[...spots]
              .sort((a, b) => a.y - b.y)
              .map((s) => {
                const kind = kindFor(flowerId, s.i)
                const Flower = FLOWER[kind]
                const c = palette[s.i % palette.length]
                return (
                  <g key={`${s.i}-${kind}`} style={{ transform: `translate(${s.x}px,${s.y}px)`, ...move }}>
                    <m.g
                      style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}
                      initial={{ scale: 0, rotate: -35, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0, transition: { duration: 0.25 } }}
                      transition={{ type: 'spring', stiffness: 170, damping: 16, delay: delay(s.i) }}
                    >
                      <Flower r={kind === 'bloom' ? s.r * 0.95 : s.r} c={c} tilt={(s.x - CX) * 0.18} />
                    </m.g>
                  </g>
                )
              })}
          </AnimatePresence>

          {/* baby's breath */}
          <AnimatePresence initial={bloom}>
            {dots.map((d, i) => (
              <m.circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={i % 3 ? 3.2 : 4.4}
                fill="#fffdf8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.92 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: bloom ? 1 + i * 0.04 : 0.2 }}
                style={move}
              />
            ))}
          </AnimatePresence>

          {/* front paper */}
          <path d={`M${CX - Wf} 236 L202 274 L206 432Z`} style={{ ...fillStyle(paper), ...move }} stroke={paperDeep} strokeOpacity=".5" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={`M${CX + Wf} 236 L198 274 L194 432Z`} style={{ ...fillStyle(paperShade), ...move }} stroke={paperDeep} strokeOpacity=".5" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={`M202 274 L204 430`} stroke="#ffffff" strokeOpacity=".35" strokeWidth="1.5" />

          {/* ribbon */}
          <g style={{ fill: mood.ribbon, transition: 'fill .6s ease' }}>
            <path d="M196 352 C180 370 178 392 170 402 L184 398 L186 410 C192 394 198 372 202 356Z" />
            <path d="M204 352 C220 370 222 392 230 402 L216 398 L214 410 C208 394 202 372 198 356Z" opacity=".88" />
            <ellipse cx="183" cy="347" rx="18" ry="9" transform="rotate(-22 183 347)" />
            <ellipse cx="217" cy="347" rx="18" ry="9" transform="rotate(22 217 347)" opacity=".88" />
            <circle cx="200" cy="351" r="7" />
          </g>
          <path d="M194 432 L193 446 M200 432 L200 447 M206 432 L207 446" stroke="#5f8a6a" strokeWidth="4" strokeLinecap="round" />
        </m.g>
      </g>
    </svg>
  )
}

export default memo(Bouquet)
