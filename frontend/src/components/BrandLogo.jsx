// Vorza symbol, shared with launcher icons and workout cards.
export function BrandMark({ height = 24, color = 'var(--brand-copper, #d9a184)', className, style }) {
  return (
    <svg className={className} viewBox="12 13 76 76" width={height} height={height}
      fill="currentColor" aria-hidden="true" focusable="false" style={{ flex: 'none', color, ...style }}>
      <path d="M14 22 L31 22 L50 58 L69 22 L86 22 L55 80 L45 80 Z M41 22 L59 22 L50 40 Z" />
    </svg>
  )
}

export default function BrandLogo({ size = 34, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <BrandMark className="brand-lockup-mark" height={size * 1.24} />
      <span className="brand-lockup-open">Vorza</span>
    </Tag>
  )
}
