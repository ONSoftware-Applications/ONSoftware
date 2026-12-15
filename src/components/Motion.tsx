import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { useCountUp } from '../lib/motion'

type CountUpProps = {
  to: number
  prefix?: string
  suffix?: string
}

/** A number that ticks up when it scrolls into view. Screen readers get the final value. */
export function CountUp({ to, prefix = '', suffix = '' }: CountUpProps) {
  const { ref, value } = useCountUp(to)
  return (
    <>
      <span ref={ref} aria-hidden="true">{prefix}{value.toLocaleString('en-GB')}{suffix}</span>
      <span className="ons-sr-only">{prefix}{to.toLocaleString('en-GB')}{suffix}</span>
    </>
  )
}

type RiseProps = {
  /** Words or phrases that slide up one after another. A node lets a word carry its own styling. */
  parts: ReactNode[]
  delayStart?: number
}

/** Headline words that rise into place on load. */
export function Rise({ parts, delayStart = 0 }: RiseProps) {
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          <span className="ons-rise">
            <span className="ons-rise__inner" style={{ '--i': index + delayStart } as CSSProperties}>
              {part}
            </span>
          </span>
          {/* The space sits outside the clipped word box, or it collapses and words run together. */}
          {index < parts.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  )
}

type TickerProps = {
  items: string[]
}

/** A slow scrolling band of words. The list is repeated so the loop is seamless. */
export function Ticker({ items }: TickerProps) {
  const loop = [...items, ...items]
  return (
    <div className="ons-ticker" aria-label={items.join(', ')} role="img">
      <div className="ons-ticker__track" aria-hidden="true">
        {loop.map((item, index) => (
          <span className="ons-ticker__item" key={`${item}-${index}`}>
            {item}
            <span className={index % 2 === 0 ? 'ons-ticker__dot' : 'ons-ticker__dot ons-ticker__dot--blue'} />
          </span>
        ))}
      </div>
    </div>
  )
}

/** Decorative logo pixels drifting behind a dark section. */
export function PixelField() {
  const pixels = [
    { left: '6%', top: '18%', size: 12, tone: 'lime', delay: '0s' },
    { left: '14%', top: '72%', size: 8, tone: 'blue', delay: '-2s' },
    { left: '38%', top: '10%', size: 6, tone: 'white', delay: '-4s' },
    { left: '52%', top: '86%', size: 10, tone: 'lime', delay: '-1s' },
    { left: '68%', top: '14%', size: 9, tone: 'blue', delay: '-3s' },
    { left: '88%', top: '40%', size: 12, tone: 'lime', delay: '-5s' },
    { left: '94%', top: '78%', size: 7, tone: 'white', delay: '-2.5s' },
    { left: '28%', top: '46%', size: 5, tone: 'blue', delay: '-3.5s' },
  ]
  return (
    <div className="ons-pixels" aria-hidden="true">
      {pixels.map((pixel, index) => (
        <span
          key={index}
          className={`ons-pixels__px ons-pixels__px--${pixel.tone}`}
          style={{ left: pixel.left, top: pixel.top, width: pixel.size, height: pixel.size, animationDelay: pixel.delay }}
        />
      ))}
    </div>
  )
}
