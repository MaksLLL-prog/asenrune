import type { ReactNode } from 'react'
import Pixel, { ICONS } from './Pixel'
import Reveal from './Reveal'

type Props = { id: string; title: string; lead?: string; children: ReactNode; className?: string }

/** One consistent frame for every section: ornament, heading, optional lead line. */
export default function Section({ id, title, lead, children, className = '' }: Props) {
  return (
    <section className={`section ${className}`} id={id}>
      <Reveal>
        <header className="section-head">
          <Pixel grid={ICONS.diamond} size={4} className="ornament" />
          <h2 className="h2">{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </header>
      </Reveal>
      {children}
    </section>
  )
}
