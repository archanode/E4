import type { JSX } from 'react'
import { discountPercent, formatEuro } from '../../data/pricing'

interface PriceTagProps {
  price: number
  /** Undiscounted price. When higher than `price` it is shown struck through with a "Save X%" pill. */
  fullPrice?: number
  /** Optional unit after the price, e.g. "lesson" renders "/lesson". */
  per?: string
  size?: 'sm' | 'md' | 'lg'
  align?: 'start' | 'center'
  /** Puts the "Save X%" pill on its own line, and keeps that line when there is no discount, so prices line up across cards. */
  stacked?: boolean
}

const priceSize = { sm: 'text-xl', md: 'text-2xl', lg: 'text-4xl' } as const

/** Gold price with an optional struck-through full price and discount pill. */
export default function PriceTag({ price, fullPrice, per, size = 'md', align = 'start', stacked = false }: PriceTagProps): JSX.Element {
  const discount = discountPercent(price, fullPrice)
  const savePill = discount > 0 && (
    <span className="self-center rounded-full bg-e4-gold/15 border border-e4-gold/50 px-2.5 py-0.5 text-[11px] font-bold font-body uppercase tracking-wider text-e4-gold whitespace-nowrap">
      Save {discount}%
    </span>
  )
  const prices = (
    <div className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 ${align === 'center' ? 'justify-center' : ''}`}>
      <span className={`font-serif ${priceSize[size]} font-bold gold-gradient`}>{formatEuro(price)}</span>
      {per && <span className="text-sm text-gold-100/80 font-body">/{per}</span>}
      {discount > 0 && (
        <s className="text-sm text-gold-100/60 font-body" aria-label={`was ${formatEuro(fullPrice ?? 0)}`}>
          {formatEuro(fullPrice ?? 0)}
        </s>
      )}
      {!stacked && savePill}
    </div>
  )
  if (!stacked) return prices
  return (
    <div>
      {prices}
      <div className="mt-1 flex h-6">{savePill}</div>
    </div>
  )
}
