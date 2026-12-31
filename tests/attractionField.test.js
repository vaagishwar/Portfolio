import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FIELD, gaussianFalloff, attractionVector } from '../src/utils/attractionField.js'

test('Gaussian falloff decreases continuously and reaches zero at the field radius', () => {
  assert.equal(gaussianFalloff(0), 1)
  assert.ok(gaussianFalloff(30) > gaussianFalloff(60))
  assert.ok(gaussianFalloff(60) > gaussianFalloff(100))
  assert.ok(gaussianFalloff(FIELD.radius - 1) < .01)
  assert.equal(gaussianFalloff(FIELD.radius), 0)
  assert.equal(gaussianFalloff(FIELD.radius + 20), 0)
})

test('attraction moves toward the cursor in every direction, position only', () => {
  assert.ok(attractionVector(25, 0).x > 0)
  assert.ok(attractionVector(-25, 0).x < 0)
  assert.ok(attractionVector(0, 25).y > 0)
  assert.ok(attractionVector(0, -25).y < 0)
  const { x, y } = attractionVector(30, -40)
  assert.ok(Math.abs(x / y + .75) < 1e-8)
  assert.deepEqual(Object.keys(attractionVector(25, 30)), ['x', 'y'])
})

test('center is stable, distant pills stay stationary, motion is bounded', () => {
  assert.deepEqual(attractionVector(0, 0), { x: 0, y: 0 })
  assert.deepEqual(attractionVector(180, 0), { x: 0, y: 0 })
  for (let d = 0; d <= FIELD.radius; d++) {
    const { x, y } = attractionVector(d, 0)
    assert.ok(Math.hypot(x, y) <= FIELD.maxPull)
    assert.ok(Math.hypot(x, y) <= d * .8 + 1e-8)
  }
})
