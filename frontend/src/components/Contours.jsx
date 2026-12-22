// A static contour drawing shared by the session and account screens.
const lines = Array.from({ length: 30 }, (_, i) => {
  const y = i * 6
  return 'M-12 ' + (135 + y) + ' C135 ' + (20 + y) + ' 153 ' + (254 - y * .4) +
    ' 288 ' + (110 + y * .64) + ' S411 ' + (y * 1.8 - 100) + ' 560 ' + (y - 42)
})

export default function Contours() {
  return <svg className="contours" aria-hidden="true" focusable="false" viewBox="0 0 520 220"
    preserveAspectRatio="none" fill="none" stroke="currentColor">
    {lines.map((d, i) => <path key={i} d={d} strokeWidth={i % 6 ? .8 : 1.6} vectorEffect="non-scaling-stroke" />)}
  </svg>
}
