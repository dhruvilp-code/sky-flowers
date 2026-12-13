const toRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

export function mix(a, b, t) {
  const [x, y] = [toRgb(a), toRgb(b)]
  return toHex(x.map((v, i) => v + (y[i] - v) * t))
}

// A flower colour plus warm mid/dark shades for petal depth.
export const shades = (hex) => ({
  base: hex,
  mid: mix(hex, '#9a4a3c', 0.13),
  dark: mix(hex, '#6b2a2a', 0.38),
})
