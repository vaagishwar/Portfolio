// Radial Gaussian field. Subtract the value at the boundary so the force
// reaches exactly zero at the finite radius, rather than abruptly snapping.
export const FIELD = Object.freeze({
  radius: 150,
  sigma: 60,
  maxPush: 27,
  centerSoftness: 12,
})

export function gaussianFalloff(distance, { radius, sigma } = FIELD) {
  if (distance >= radius) return 0
  const edge = Math.exp(-(radius * radius) / (2 * sigma * sigma))
  const value = Math.exp(-(distance * distance) / (2 * sigma * sigma))
  return Math.max(0, (value - edge) / (1 - edge))
}

export function repulsionVector(dx, dy, config = FIELD) {
  const distance = Math.hypot(dx, dy)
  const strength = gaussianFalloff(distance, config)
  const normalized = Math.hypot(dx, dy, config.centerSoftness)
  const magnitude = config.maxPush * strength
  return {
    x: (dx / normalized) * magnitude,
    y: (dy / normalized) * magnitude,
  }
}
