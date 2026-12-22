// Decorative layers use the card's existing coordinates. No workout data is
// encoded in the curves, and a transparent export never gains a background.
export const FINISHES = ['Flow', 'Orbit', 'Pure']

export function drawFinish(ctx, width, height, colors, finish, rtl) {
  if (!colors.bg || finish === 'Pure' || !FINISHES.includes(finish)) return
  ctx.save()
  if (rtl) { ctx.translate(width, 0); ctx.scale(-1, 1) }
  const depth = Math.min(width * .64, height * .49)
  const tint = ctx.createLinearGradient(0, 0, width, 0)
  tint.addColorStop(0, colors.bg)
  tint.addColorStop(1, colors.acc)
  ctx.strokeStyle = tint
  for (let i = 0; i < 26; i++) {
    const t = i / 25
    ctx.globalAlpha = (.24 - .18 * t) * (colors.onAccent ? .55 : 1)
    ctx.lineWidth = i % 6 === 0 ? 3 : 1.5
    ctx.beginPath()
    if (finish === 'Orbit') {
      ctx.arc(width * .94, depth * .04, depth * (.18 + t * .78), 0, Math.PI * 2)
    } else {
      ctx.moveTo(width * .18, -8)
      ctx.bezierCurveTo(width * .60, depth * (.27 + t), width * .71, -depth * .22, width + 8, depth * (.23 + .61 * t))
    }
    ctx.stroke()
  }
  ctx.restore()
}

export function drawMetric(ctx, item, colors, rtl, roundRect) {
  const { x, y, w, h } = item
  ctx.save()
  roundRect(ctx, x, y, w, h, 30)
  ctx.fillStyle = colors.tile
  ctx.fill()
  if (colors.bg) {
    const gloss = ctx.createLinearGradient(x, y, x, y + h)
    gloss.addColorStop(0, colors.light ? 'rgba(0,0,0,.035)' : 'rgba(255,255,255,.07)')
    gloss.addColorStop(1, 'rgba(127,127,127,0)')
    ctx.fillStyle = gloss
    ctx.fill()
    ctx.strokeStyle = colors.sep
    ctx.lineWidth = 2
    ctx.stroke()
    // A small marker at the leading edge leaves the text box untouched.
    ctx.fillStyle = colors.acc
    roundRect(ctx, rtl ? x + w - 12 : x + 6, y + h * .31, 6, h * .38, 3)
    ctx.fill()
  }
  ctx.restore()
}
