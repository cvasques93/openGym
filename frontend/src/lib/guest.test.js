import { expect, test } from 'vitest'
import { guestAllowed } from './guest.js'
import { DEMO } from './demo.js'

test('Vorza has no public demo or guest entrance', () => {
  expect(DEMO).toBe(false)
  for (const config of [undefined, null, {}, { allow_guest: true }, { allow_guest: false }]) {
    expect(guestAllowed(config)).toBe(false)
  }
})
