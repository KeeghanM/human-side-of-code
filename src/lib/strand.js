// A closed tube swept along a trefoil. The same renderer draws the static
// poster and the interactive frames. No animation loop runs while idle.
const tau = 2 * Math.PI
const { cos, sin, max, min } = Math
function path(t, open) {
  const a = 1 - open
  const x = a * (sin(t) + 2 * sin(2 * t)) + open * 2.52 * cos(t)
  const y = a * (cos(t) - 2 * cos(2 * t)) + open * 2.52 * sin(t)
  const z = a * (-1.5 * sin(3 * t))
  const bend = a * 0.155
  const turn = a * -0.76
  const up = y * cos(bend) - z * sin(bend)
  return [
    x * cos(turn) - up * sin(turn),
    x * sin(turn) + up * cos(turn),
    z * cos(bend) + y * sin(bend),
  ]
}

export function render(size, open = 0, quick = false) {
  const raw = new Uint8ClampedArray(size * size * 4)
  const depth = new Float32Array(size * size).fill(-100)
  const n = quick ? 390 : 1300
  const sides = quick ? 40 : 96
  const points = Array.from({ length: n }, (_, i) => path((tau * i) / n, open))
  const lengths = [0]
  for (let i = 0; i < n; i++) {
    const [x, y, z] = points[i],
      q = points[(i + 1) % n]
    lengths.push(lengths[i] + Math.hypot(q[0] - x, q[1] - y, q[2] - z))
  }
  const radius = 0.59 - open * 0.09
  const scale = size / 7.84
  const waves = 260
  // Draw the frontmost fragment only, interpolating light and arclength.
  function triangle(a, b, c) {
    const [x, y, z, l, u] = a
    const dx = b[0] - x,
      dy = b[1] - y,
      ex = c[0] - x,
      ey = c[1] - y
    const det = dx * ey - dy * ex
    if (det < 0.0001) return
    const left = max(0, Math.ceil(min(x, b[0], c[0])))
    const right = min(size - 1, Math.floor(max(x, b[0], c[0])))
    const top = max(0, Math.ceil(min(y, b[1], c[1])))
    const bottom = min(size - 1, Math.floor(max(y, b[1], c[1])))
    for (let row = top; row <= bottom; row++) {
      for (let col = left; col <= right; col++) {
        const p = ((col - x) * ey - (row - y) * ex) / det
        const q = ((row - y) * dx - (col - x) * dy) / det
        if (p < -0.0001 || q < -0.0001 || p + q > 1.0001) continue
        const d = z + (b[2] - z) * p + (c[2] - z) * q
        const k = row * size + col
        if (d <= depth[k]) continue
        depth[k] = d
        const light = l + (b[3] - l) * p + (c[3] - l) * q
        const f = u + (b[4] - u) * p + (c[4] - u) * q
        const r = f - Math.floor(f)
        const rib = 0.5 - 0.5 * cos(r * tau)
        const glint = (0.5 + 0.5 * sin(r * tau)) ** 4
        const value =
          light * (0.64 + 0.36 * rib ** 0.36) + glint * 0.145 * (0.45 + light)
        const hot = max(0, value - 0.79)
        raw[4 * k] = 1 + 73 * value ** 1.45 + hot * 98
        raw[4 * k + 1] = 29 + 192 * value + hot * 68
        raw[4 * k + 2] = 15 + 21 * value + hot * 109
        raw[4 * k + 3] = 255
      }
    }
  }
  let prev
  for (let i = 0; i <= n; i++) {
    const [x, y, z] = points[i % n],
      a = points[(i + n - 1) % n],
      b = points[(i + 1) % n]
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2]
    const h = Math.hypot(dx, dy) || 1,
      len = Math.hypot(h, dz)
    const vx = dy / h,
      vy = -dx / h
    let shade = 0
    for (let k = 0; k < n; k += Math.floor(n / 75)) {
      const [px, py, pz] = points[k]
      if (pz < z + 0.5) continue
      const r2 =
        (x - px - 0.23 * (pz - z)) ** 2 + (y - py - 0.4 * (pz - z)) ** 2
      shade = max(shade, 0.79 * max(0, 1 - r2 * 0.37))
    }
    const ring = []
    const u = (waves * lengths[i]) / lengths[n]
    for (let j = 0; j <= sides; j++) {
      const phi = (tau * j) / sides,
        w = sin(phi),
        v = cos(phi)
      const nx = v * vx - (w * vy * dz) / len,
        ny = v * vy + (w * vx * dz) / len,
        nz = (w * h) / len
      const soft = max(0, 0.5 + 0.5 * (-0.36 * nx - 0.79 * ny + 0.49 * nz))
      const spec = max(0, -0.29 * nx - 0.59 * ny + 0.75 * nz) ** 11
      const fill = max(0, 0.84 * nx + 0.05 * ny + 0.5 * nz) ** 7
      const l =
        (0.17 + 0.83 * soft ** 1.42 + 0.31 * spec + 0.38 * fill) * (1 - shade)
      ring.push([
        size / 2 + (x + radius * nx) * scale,
        size / 2 + (y + radius * ny + 0.085) * scale,
        z + radius * nz,
        l,
        u,
      ])
      if (prev && j) {
        triangle(prev[j - 1], ring[j - 1], ring[j])
        triangle(prev[j - 1], ring[j], prev[j])
      }
    }
    prev = ring
  }
  return raw
}
