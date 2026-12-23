// The open ring and rounded plates use the same grid as the launcher icons.
export function BrandMark({ height = 24, color = 'var(--brand-copper, #d9a184)', className, style }) {
  return (
    <svg className={className} viewBox="12 12 76 76" width={height} height={height}
      fill="currentColor" aria-hidden="true" focusable="false" style={{ flex: 'none', color, ...style }}>
      <path d="M22 32 A33.287 33.287 0 0 1 78 32 M22 68 A33.287 33.287 0 0 0 78 68" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <rect x="29" y="46.75" width="42" height="6.5" />
      <rect x="15.3" y="40" width="7.4" height="20" rx="3.5" />
      <rect x="77.3" y="40" width="7.4" height="20" rx="3.5" />
      <rect x="24.75" y="33" width="8.5" height="34" rx="4" />
      <rect x="66.75" y="33" width="8.5" height="34" rx="4" />
    </svg>
  )
}

export default function BrandLogo({ size = 34, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <BrandMark className="brand-lockup-mark" height={size * 1.24} />
      <span className="brand-lockup-open">open</span><span className="brand-lockup-gym">Gym</span>
    </Tag>
  )
}
