import type { ReactNode } from 'react'

/**
 * A fact or rule only the owner can supply, shown highlighted on the page.
 * scripts/prerender.mjs refuses to build the live site while any are left.
 */
export default function OwnerBlank({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <mark data-owner-blank className="rounded bg-gold-400 px-1.5 py-0.5 font-bold text-e4-ocean">
      [TO CONFIRM: {children}]
    </mark>
  )
}
