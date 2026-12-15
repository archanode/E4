import type { ReactNode } from 'react'
import { Diamond } from '../ui/Icon'
import PageHero from '../ui/PageHero'

interface LegalPageProps {
  label: string
  title: string
  updated: string
  children: ReactNode
}

/** Shared shell for plain text pages (privacy, cookies): hero + readable column. */
export function LegalPage({ label, title, updated, children }: LegalPageProps): React.JSX.Element {
  return (
    <div>
      <PageHero label={label} title={title}>
        <span className="text-sm">Last updated: {updated}</span>
      </PageHero>
      <section className="py-12 sm:py-16 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-10 text-gold-100/80 font-body leading-relaxed">{children}</div>
      </section>
    </div>
  )
}

interface SectionProps {
  heading: string
  children: ReactNode
}

export function LegalSection({ heading, children }: SectionProps): React.JSX.Element {
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-2xl font-bold text-gold-100">{heading}</h2>
      {children}
    </div>
  )
}

export function LegalList({ children }: { children: ReactNode }): React.JSX.Element {
  return <ul className="space-y-2">{children}</ul>
}

export function LegalItem({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <li className="flex items-start gap-3">
      <Diamond />
      <span>{children}</span>
    </li>
  )
}
