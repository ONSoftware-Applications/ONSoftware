type LogoMarkProps = {
  /** "dark" for use on dark backgrounds (white O, lime pixels), "light" for light backgrounds. */
  tone?: 'dark' | 'light'
  className?: string
}

const RING = 'M 24.3 73.0 A 38 38 0 1 1 38.2 91.1'
const N_SHAPE = '116,108 116,12 136,12 164,72 164,12 184,12 184,108 164,108 136,48 136,108'

/** The ONSoftware "Pixel O" mark, drawn inline so its pixels can animate. */
export function LogoMark({ tone = 'dark', className }: LogoMarkProps) {
  const ring = tone === 'dark' ? '#F6F7FB' : '#0B1B33'
  const pixelA = tone === 'dark' ? '#C8F55A' : '#2F6BFF'
  const pixelB = tone === 'dark' ? '#2F6BFF' : '#0B1B33'

  return (
    <svg className={className ? `ons-logo ${className}` : 'ons-logo'} viewBox="0 0 188 116" aria-hidden="true" focusable="false">
      <path d={RING} fill="none" stroke={ring} strokeWidth="20" />
      <rect className="ons-logo__px" x="24" y="81" width="10" height="10" fill={pixelA} />
      <rect className="ons-logo__px" x="12" y="93" width="9" height="9" fill={pixelB} />
      <rect className="ons-logo__px" x="27" y="98" width="7" height="7" fill={pixelA} />
      <rect className="ons-logo__px" x="3" y="106" width="6" height="6" fill={pixelB} />
      <polygon points={N_SHAPE} fill="#2F6BFF" />
    </svg>
  )
}

type BrandMarkProps = {
  inverted?: boolean
}

/** Mark plus the ONSoftware wordmark. The header and footer are dark, so the default tone is dark. */
export default function BrandMark({ inverted = false }: BrandMarkProps) {
  return (
    <span className={inverted ? 'ons-brand ons-brand--light' : 'ons-brand'}>
      <LogoMark tone={inverted ? 'light' : 'dark'} className="ons-brand__mark" />
      <span className="ons-brand__name">ONSoftware</span>
    </span>
  )
}
