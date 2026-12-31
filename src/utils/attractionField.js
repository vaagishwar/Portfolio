// Radial Gaussian field. Subtract the value at the boundary so the force
// reaches exactly zero at the finite radius, rather than abruptly snapping.
export const FIELD = Object.freeze({
  radius: 150,
  sigma: 60,
  maxPull: 27,
  centerSoftness: 12,
})

export function gaussianFalloff(distance, { radius, sigma } = FIELD) {
  if (distance >= radius) return 0
  const edge = Math.exp(-(radius * radius) / (2 * sigma * sigma))
  const value = Math.exp(-(distance * distance) / (2 * sigma * sigma))
  return Math.max(0, (value - edge) / (1 - edge))
}

export function attractionVector(dx, dy, config = FIELD) {
  const distance = Math.hypot(dx, dy)
  if (distance === 0 || distance >= config.radius) return { x: 0, y: 0 }
  const strength = gaussianFalloff(distance, config)
  const normalized = Math.hypot(dx, dy, config.centerSoftness)
  // dx/dy point toward the cursor. Cap the fraction so a hovered pill
  // approaches the cursor without crossing it or pushing its hit area away.
  const fraction = Math.min(.8, config.maxPull * strength / normalized)
  return { x: dx * fraction, y: dy * fraction }
}
