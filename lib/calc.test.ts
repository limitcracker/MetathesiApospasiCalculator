import assert from 'node:assert/strict'
import test from 'node:test'

import { computeBandedDurationPoints } from './calc'

const apospasi = { perYear: 1, tier1: 10, tier2: 20, multiplier1: 1, multiplier2: 1.5, multiplier3: 2 }

test('apospasi seniority points use each band rate on its own years', () => {
  assert.equal(computeBandedDurationPoints(apospasi, 10), 10)
  assert.equal(computeBandedDurationPoints(apospasi, 15), 17.5)
  assert.equal(computeBandedDurationPoints(apospasi, 21), 27)
  assert.equal(computeBandedDurationPoints(apospasi, 25), 35)
})

test('one extra month does not jump across a band boundary', () => {
  const tenYears = computeBandedDurationPoints(apospasi, 10)
  const tenYearsOneMonth = computeBandedDurationPoints(apospasi, 121 / 12)
  assert.equal(tenYearsOneMonth - tenYears, 0.125)
})
