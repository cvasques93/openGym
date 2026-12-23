import { describe, it, expect, vi } from 'vitest'
import { drawFinish, drawMetric } from './share-finish.js'

const context = () => ({
  save: vi.fn(), restore: vi.fn(), stroke: vi.fn(), fill: vi.fn(),
  createLinearGradient: () => ({ addColorStop: vi.fn() }),
  translate: vi.fn(), scale: vi.fn(), moveTo: vi.fn(), beginPath: vi.fn(),
  arc: vi.fn(), bezierCurveTo: vi.fn(),
})
const palette = { bg: '#101010', acc: '#d9a184', tile: '#202020', sep: '#505050' }

describe('workout artwork', () => {
  it.each(['Flow', 'Orbit', 'Pure'])('keeps transparent exports clear for %s', finish => {
    const ctx = context()
    drawFinish(ctx, 1080, 1920, { ...palette, bg: null }, finish, false)
    expect(ctx.stroke).not.toHaveBeenCalled()
  })
  it('leaves Pure flat and mirrors artwork for RTL', () => {
    const ctx = context()
    drawFinish(ctx, 1080, 1080, palette, 'Pure', false)
    expect(ctx.stroke).not.toHaveBeenCalled()
    drawFinish(ctx, 1080, 1080, palette, 'Flow', true)
    expect(ctx.scale).toHaveBeenCalledWith(-1, 1)
    expect(ctx.bezierCurveTo).toHaveBeenCalled()
    drawFinish(ctx, 1080, 6000, palette, 'Orbit', false)
    expect(ctx.arc).toHaveBeenCalled()
    expect(ctx.restore).toHaveBeenCalledTimes(2)
  })
  it('leaves a transparent tile free of decorative markers', () => {
    const ctx = context()
    const rect = vi.fn()
    drawMetric(ctx, { x: 96, y: 150, w: 300, h: 128 }, { ...palette, bg: null }, false, rect)
    expect(rect).toHaveBeenCalledTimes(1)
    expect(ctx.fill).toHaveBeenCalledTimes(1)
    expect(ctx.stroke).not.toHaveBeenCalled()
  })
})
